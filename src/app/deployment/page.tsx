
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Editor } from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const deploymentScript = `#!/usr/bin/env bash
# --- fill these ---
SRC_PROJ="source-project-id"
SRC_SITE="source-site-id"          # often same as SRC_PROJ
SRC_CH="live"                      # or a preview channel id
SRC_BUCKET="source-bucket-name"    # e.g. gcs bucket used for exports

TGT_PROJ="target-project-id"
TGT_SITE="target-site-id"
TGT_CH="live"
TGT_BUCKET="target-bucket-name"
EXPORT_PREFIX="firebase-export-$(date +%Y%m%d-%H%M%S)"
# -------------------

set -euo pipefail

echo "== Auth and project =="
gcloud auth list
firebase login:list || true

echo "== Hosting clone =="
# Clone latest deployed version from SRC to TGT
firebase use "$SRC_PROJ"
firebase hosting:clone "\${SRC_SITE}:\${SRC_CH}" "\${TGT_SITE}:\${TGT_CH}" --project "$SRC_PROJ"

echo "== Firestore export =="
gcloud config set project "$SRC_PROJ"
gcloud firestore export "gs://\${SRC_BUCKET}/\${EXPORT_PREFIX}" --database="(default)"

echo "== Firestore import =="
gcloud config set project "$TGT_PROJ"
gcloud firestore import "gs://\${SRC_BUCKET}/\${EXPORT_PREFIX}" --database="(default)"

echo "== Auth users export/import =="
firebase use "$SRC_PROJ"
firebase auth:export /tmp/users.json --format=json --project "$SRC_PROJ"
firebase use "$TGT_PROJ"
firebase auth:import /tmp/users.json --project "$TGT_PROJ"

echo "== Storage copy =="
# Copy all objects between buckets (recursive, parallel)
gsutil -m cp -R "gs://\${SRC_BUCKET}/*" "gs://\${TGT_BUCKET}/"

echo "Done."
`;

export default function DeploymentScriptPage() {
    const { toast } = useToast();

    const handleCopy = () => {
        navigator.clipboard.writeText(deploymentScript.replace(/\\\$/g, '$')); // Remove escapes before copying
        toast({
            title: "Copied to clipboard!",
            description: "The deployment script has been copied to your clipboard.",
        });
    };

  return (
    <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-bold">Firebase Project Clone Script</CardTitle>
                            <CardDescription>
                                This shell script is used to clone a Firebase project, including Hosting, Firestore, Auth, and Storage.
                            </CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={handleCopy}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Script
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-md overflow-hidden">
                         <Editor
                            height="70vh"
                            language="shell"
                            theme="vs-dark"
                            value={deploymentScript}
                            options={{
                                readOnly: true,
                                domReadOnly: true,
                                minimap: { enabled: false },
                                scrollbar: {
                                    vertical: 'auto'
                                },
                                wordWrap: 'on'
                            }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Editor } from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Copy, Terminal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const deploymentScript = `#!/usr/bin/env bash

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | sed 's/#.*//g' | xargs)
fi

# --- Variables (can be set in .env file) ---
SRC_PROJ=\${SOURCE_PROJECT_ID}
SRC_SITE=\${SOURCE_SITE_ID:-\$SRC_PROJ} # Defaults to SRC_PROJ if not set
SRC_BUCKET=\${SOURCE_BUCKET}

TGT_PROJ=\${TARGET_PROJECT_ID}
TGT_SITE=\${TARGET_SITE_ID:-\$TGT_PROJ} # Defaults to TGT_PROJ if not set
TGT_BUCKET=\${TARGET_BUCKET}

ACTION=\${DO:-all} # Defaults to 'all' if not set
# ---------------------------------------------

# --- Fixed Variables ---
SRC_CH="live"
TGT_CH="live"
EXPORT_PREFIX="firebase-export-$(date +%Y%m%d-%H%M%S)"
# ---------------------

set -euo pipefail

# Helper function to check if a variable is set
check_var() {
    if [ -z "\${!1}" ]; then
        echo "Error: Environment variable $1 is not set. Please define it in the .env file."
        exit 1
    fi
}

echo "== Configuration =="
echo "SOURCE PROJECT: \${SRC_PROJ}"
echo "TARGET PROJECT: \${TGT_PROJ}"
echo "ACTION: \${ACTION}"
echo "==================="

echo "== Authenticating =="
gcloud auth list
firebase login:list || true
echo "==================="


if [[ "$ACTION" == "hosting" || "$ACTION" == "all" ]]; then
    echo "== Hosting Clone =="
    check_var "SRC_PROJ"
    check_var "SRC_SITE"
    check_var "TGT_SITE"
    firebase use "\${SRC_PROJ}"
    firebase hosting:clone "\${SRC_SITE}:\${SRC_CH}" "\${TGT_SITE}:\${TGT_CH}" --project "\${SRC_PROJ}"
    echo "==================="
fi

if [[ "$ACTION" == "firestore" || "$ACTION" == "all" ]]; then
    echo "== Firestore Export/Import =="
    check_var "SRC_PROJ"
    check_var "SRC_BUCKET"
    check_var "TGT_PROJ"
    
    echo "Exporting from \${SRC_PROJ}..."
    gcloud config set project "\${SRC_PROJ}"
    gcloud firestore export "gs://\${SRC_BUCKET}/\${EXPORT_PREFIX}" --database="(default)"
    
    echo "Importing to \${TGT_PROJ}..."
    gcloud config set project "\${TGT_PROJ}"
    gcloud firestore import "gs://\${SRC_BUCKET}/\${EXPORT_PREFIX}" --database="(default)"
    echo "========================="
fi

if [[ "$ACTION" == "auth" || "$ACTION" == "all" ]]; then
    echo "== Auth Users Export/Import =="
    check_var "SRC_PROJ"
    check_var "TGT_PROJ"

    echo "Exporting from \${SRC_PROJ}..."
    firebase use "\${SRC_PROJ}"
    firebase auth:export /tmp/users.json --format=json --project "\${SRC_PROJ}"
    
    echo "Importing to \${TGT_PROJ}..."
    firebase use "\${TGT_PROJ}"
    firebase auth:import /tmp/users.json --project "\${TGT_PROJ}"
    echo "============================"
fi

if [[ "$ACTION" == "storage" || "$ACTION" == "all" ]]; then
    echo "== Storage Copy =="
    check_var "SRC_BUCKET"
    check_var "TGT_BUCKET"
    echo "Copying from gs://\${SRC_BUCKET} to gs://\${TGT_BUCKET}/..."
    gsutil -m cp -R "gs://\${SRC_BUCKET}/*" "gs://\${TGT_BUCKET}/"
    echo "=================="
fi

echo "Done."
`;

const envFileContent = `
# Source Firebase Project Details (Production)
SOURCE_PROJECT_ID=prod-project-12345
SOURCE_SITE_ID=prod-project-12345
SOURCE_BUCKET=prod-project-12345.appspot.com

# Target Firebase Project Details (Staging)
TARGET_PROJECT_ID=staging-project-67890
TARGET_SITE_ID=staging-project-67890
TARGET_BUCKET=staging-project-67890.appspot.com

# Action to perform: hosting | firestore | auth | storage | all
DO=all
`

export default function DeploymentScriptPage() {
    const { toast } = useToast();

    const handleCopy = (content: string, title: string) => {
      try {
        navigator.clipboard.writeText(content);
        toast({
            title: "Copied to clipboard!",
            description: `The ${title} has been copied to your clipboard.`,
        });
      } catch (err) {
         toast({
            variant: "destructive",
            title: "Copy Failed",
            description: "Could not copy to clipboard. Please copy the content manually.",
        });
        console.error("Failed to copy to clipboard:", err);
      }
    };

  return (
    <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Firebase Project Clone Script</CardTitle>
                    <CardDescription>
                        A powerful shell script to clone a Firebase project, including Hosting, Firestore, Auth, and Storage.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Alert>
                      <Terminal className="h-4 w-4" />
                      <AlertTitle>How to Use</AlertTitle>
                      <AlertDescription>
                        <ol className="list-decimal list-inside space-y-2 mt-2">
                            <li>Save the script below as a file, for example, <code>clone.sh</code>. Make it executable with <code>chmod +x clone.sh</code>.</li>
                            <li>Create a file named <code>.env</code> in the same directory as your script.</li>
                            <li>Copy the content from the ".env File Example" card into your <code>.env</code> file and fill in your **actual** project details.</li>
                            <li>Run the script from your terminal: <code>./clone.sh</code>.</li>
                        </ol>
                      </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>Clone Script</CardTitle>
                            <CardDescription>
                                This script reads configuration from a <code>.env</code> file.
                            </CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleCopy(deploymentScript, 'deployment script')}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Script
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-md overflow-hidden">
                         <Editor
                            height="60vh"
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

             <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>.env File Example</CardTitle>
                            <CardDescription>
                                Create this file in the same directory as your script to configure the variables.
                            </CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleCopy(envFileContent, '.env content')}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Content
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-md overflow-hidden">
                         <Editor
                            height="30vh"
                            language="shell"
                            theme="vs-dark"
                            value={envFileContent}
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

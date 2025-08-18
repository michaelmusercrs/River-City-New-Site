
'use client';

import { useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CheckCircle, UploadCloud, XCircle, Loader2, Sparkles } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { uploadFile } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

type UploadResult = {
  fileName: string;
  success: boolean;
  message: string;
  path?: string;
  prompt?: string;
};

export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [aiFile, setAiFile] = useState<File | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const handleFileChange = (setter: React.Dispatch<React.SetStateAction<File | null>>) => (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setter(event.target.files[0]);
      setUploadResult(null);
    }
  };

  const handleFormSubmit = async (formData: FormData, file: File | null) => {
    if (!file) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a file to upload.' });
      return;
    }
    
    setLoading(true);
    setUploadResult(null);
    
    try {
      const result = await uploadFile(formData);
      setUploadResult({ ...result, fileName: file.name });
      if (result.success) {
        toast({ title: 'Upload Complete!', description: result.message });
      } else {
        toast({ variant: 'destructive', title: 'Upload Failed', description: result.message });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : 'An unknown error occurred.';
      setUploadResult({ fileName: file.name, success: false, message });
      toast({ variant: 'destructive', title: 'Upload Failed', description: message });
    } finally {
      setLoading(false);
      formRef.current?.reset();
      setAiFile(null);
    }
  };

  const onAiSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    handleFormSubmit(formData, aiFile);
  }

  return (
    <div className="container mx-auto py-12">
        <div className="w-full max-w-2xl mx-auto">
             <Card>
                <CardHeader>
                <CardTitle className="text-2xl font-bold flex items-center gap-2"><Sparkles className="h-6 w-6 text-primary"/> Smart Upload</CardTitle>
                <CardDescription>Upload general-purpose images like project photos for a gallery or blog. Use a descriptive prompt for better organization. These images will be saved to a general pool.</CardDescription>
                </CardHeader>
                <CardContent>
                <form ref={formRef} onSubmit={onAiSubmit} className="space-y-6">
                    <div className="space-y-2">
                    <Label htmlFor="ai-file">Image</Label>
                    <Input id="ai-file" name="file" type="file" onChange={handleFileChange(setAiFile)} accept="image/png, image/jpeg, image/gif, image/webp" />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="prompt">AI Prompt (Optional)</Label>
                    <Textarea id="prompt" name="prompt" placeholder="e.g., 'A photo of a new roof installation' or 'Company logo for social media'" />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading || !aiFile}>
                    {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin"/> Uploading...</> : <><Sparkles className="mr-2 h-5 w-5"/> Upload with AI</>}
                    </Button>
                </form>
                </CardContent>
            </Card>

            {(loading || uploadResult) && (
            <div className="mt-6 space-y-4">
                {loading && <Skeleton className="w-full h-16" />}
                {uploadResult && !loading && (
                <div className={`flex items-start gap-4 p-3 rounded-md text-sm ${uploadResult.success ? 'bg-green-900/20 text-green-300' : 'bg-red-900/20 text-red-300'}`}>
                    {uploadResult.success ? <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" /> : <XCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />}
                    <div className="flex-grow">
                    <p className="font-semibold truncate">{uploadResult.fileName}</p>
                    <p className="text-xs">{uploadResult.message}</p>
                    {uploadResult.path && <p className="text-xs mt-1">Saved to: <code className="bg-muted px-1 py-0.5 rounded">{uploadResult.path}</code></p>}
                    </div>
                </div>
                )}
                {uploadResult?.prompt && (
                <Alert>
                    <AlertTitle>Image Reference</AlertTitle>
                    <AlertDescription>
                    You can reference this image using its 'Saved to' path in blog posts or other areas of the site.
                    </AlertDescription>
                </Alert>
                )}
            </div>
            )}
        </div>
    </div>
  );
}

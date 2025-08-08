
'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { uploadFile } from './actions';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, UploadCloud, XCircle } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState<{success: boolean, message: string, path?: string} | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
      setUploadResult(null);
      setUploadProgress(0);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select a file to upload.',
      });
      return;
    }

    setLoading(true);
    setUploadResult(null);

    const formData = new FormData(event.currentTarget);
    
    // Using XMLHttpRequest to get upload progress
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        const percentComplete = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(percentComplete);
      }
    });

    xhr.addEventListener('load', () => {
        setLoading(false);
        if (xhr.status === 200) {
            try {
                const result = JSON.parse(xhr.responseText);
                setUploadResult(result);
                if (result.success) {
                    toast({
                        title: 'Success!',
                        description: `File uploaded successfully. Path: ${result.path}`,
                    });
                    const form = event.target as HTMLFormElement;
                    form.reset();
                    setFile(null);
                } else {
                     toast({
                        variant: 'destructive',
                        title: 'Upload Failed',
                        description: result.message,
                    });
                }
            } catch(e) {
                 toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: 'An unexpected error occurred while processing the response.',
                });
                setUploadResult({ success: false, message: 'An unexpected error occurred.' });
            }
        } else {
            setLoading(false);
            toast({
                variant: 'destructive',
                title: 'Upload Failed',
                description: `Server responded with status ${xhr.status}.`,
            });
            setUploadResult({ success: false, message: `Upload failed with status ${xhr.status}` });
        }
    });

    xhr.addEventListener('error', () => {
      setLoading(false);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An upload error occurred.',
      });
       setUploadResult({ success: false, message: 'Network error during upload.' });
    });

    xhr.open('POST', '/api/upload');
    xhr.send(formData);
  };

  return (
    <div className="container mx-auto py-12">
       <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Smart File Upload</CardTitle>
          <CardDescription>Upload an image and our AI will automatically classify and place it. Add a prompt for more context.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="file">File</Label>
              <Input
                id="file"
                name="file"
                type="file"
                required
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/gif, image/webp"
                className="file:text-primary file:font-semibold"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="prompt">AI Prompt (Optional)</Label>
              <Textarea
                id="prompt"
                name="prompt"
                placeholder="e.g., 'A photo of a new roof installation' or 'Company logo with a transparent background'"
              />
            </div>
            
            {loading && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Uploading: {file?.name}</p>
                <Progress value={uploadProgress} />
                <p className="text-xs text-center">{uploadProgress}%</p>
              </div>
            )}

            {uploadResult && (
              <div className={`flex items-center gap-4 p-4 rounded-md ${uploadResult.success ? 'bg-green-900/20 text-green-300' : 'bg-red-900/20 text-red-300'}`}>
                {uploadResult.success ? <CheckCircle className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                <div>
                  <p className="font-semibold">{uploadResult.success ? 'Upload Complete' : 'Upload Failed'}</p>
                  <p className="text-sm">{uploadResult.message}</p>
                   {uploadResult.path && <p className="text-xs mt-1">Saved to: <code className="bg-muted px-1 py-0.5 rounded">{uploadResult.path}</code></p>}
                </div>
              </div>
            )}
            
            <Button type="submit" className="w-full" disabled={loading || !file}>
                {loading ? 'Uploading...' : <><UploadCloud className="mr-2 h-5 w-5"/> Upload File</>}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

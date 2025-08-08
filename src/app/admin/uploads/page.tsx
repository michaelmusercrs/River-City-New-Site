
'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, UploadCloud, XCircle, Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

type UploadResult = {
  fileName: string;
  success: boolean;
  message: string;
  path?: string;
};

export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResults, setUploadResults] = useState<UploadResult[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFiles(Array.from(event.target.files));
      setUploadResults([]);
      setUploadProgress(0);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select one or more files to upload.',
      });
      return;
    }

    setLoading(true);
    setUploadResults([]);
    const results: UploadResult[] = [];
    const form = event.currentTarget;
    const prompt = (form.elements.namedItem('prompt') as HTMLTextAreaElement).value;


    for (let i = 0; i < files.length; i++) {
        setCurrentFileIndex(i);
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        if (prompt) {
            formData.append('prompt', prompt);
        }

        try {
            const result = await uploadFileWithProgress(formData);
            results.push({ ...result, fileName: file.name });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'An unknown error occurred.';
            results.push({ fileName: file.name, success: false, message });
        }
        setUploadResults([...results]);
    }
    
    setLoading(false);
    toast({
        title: 'Upload Complete!',
        description: `${results.filter(r => r.success).length} of ${files.length} files uploaded successfully.`,
    });
    const uploadInput = form.elements.namedItem('file') as HTMLInputElement;
    uploadInput.value = '';
    setFiles([]);
  };

  const uploadFileWithProgress = (formData: FormData): Promise<{success: boolean, message: string, path?: string}> => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
            if (event.lengthComputable) {
                const percentComplete = Math.round((event.loaded / event.total) * 100);
                setUploadProgress(percentComplete);
            }
        });

        xhr.addEventListener('load', () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const result = JSON.parse(xhr.responseText);
                    resolve(result);
                } catch (e) {
                    reject(new Error('Failed to parse server response.'));
                }
            } else {
                try {
                    const result = JSON.parse(xhr.responseText);
                    reject(new Error(result.message || `Upload failed with status ${xhr.status}`));
                } catch (e) {
                    reject(new Error(`Upload failed with status ${xhr.status}`));
                }
            }
        });

        xhr.addEventListener('error', () => {
            reject(new Error('A network error occurred during the upload.'));
        });
        
        xhr.addEventListener('abort', () => {
            reject(new Error('The upload was aborted.'));
        });

        xhr.open('POST', '/api/upload');
        xhr.send(formData);
    });
  }


  return (
    <div className="container mx-auto py-12">
       <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Smart File Upload</CardTitle>
          <CardDescription>Upload multiple images and our AI will automatically classify and place them. Use the prompt for more context (e.g., "main company logo").</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="file">Files</Label>
              <Input
                id="file"
                name="file"
                type="file"
                required
                multiple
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
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Uploading file {currentFileIndex + 1} of {files.length}: {files[currentFileIndex]?.name}</span>
                </div>
                <Progress value={uploadProgress} />
                <p className="text-xs text-center">{uploadProgress}%</p>
              </div>
            )}

            {uploadResults.length > 0 && !loading && (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                <h3 className="font-semibold">Upload Results</h3>
                {uploadResults.map((result, index) => (
                    <div key={index} className={`flex items-start gap-4 p-3 rounded-md text-sm ${result.success ? 'bg-green-900/20 text-green-300' : 'bg-red-900/20 text-red-300'}`}>
                        {result.success ? <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" /> : <XCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />}
                        <div className="flex-grow">
                        <p className="font-semibold truncate">{result.fileName}</p>
                        <p className="text-xs">{result.message}</p>
                        {result.path && <p className="text-xs mt-1">Saved to: <code className="bg-muted px-1 py-0.5 rounded">{result.path}</code></p>}
                        </div>
                    </div>
                ))}
              </div>
            )}
            
            <Button type="submit" className="w-full" disabled={loading || files.length === 0}>
                {loading ? 'Uploading...' : <><UploadCloud className="mr-2 h-5 w-5"/> Upload {files.length > 0 ? files.length : ''} File(s)</>}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

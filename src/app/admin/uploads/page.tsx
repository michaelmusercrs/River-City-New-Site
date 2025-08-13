
'use client';

import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, UploadCloud, XCircle, Loader2, QrCode } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import Script from 'next/script';
import { teamMembers } from '@/lib/team-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

  // QR Generator State
  const [isQrScriptLoaded, setQrScriptLoaded] = useState(false);
  const [qrText, setQrText] = useState('https://example.com');
  const [qrSize, setQrSize] = useState(300);
  const [qrErrorLevel, setQrErrorLevel] = useState('M');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState('');
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (isQrScriptLoaded) {
      generateQR();
    }
  }, [isQrScriptLoaded]);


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
        
        try {
            const result = await uploadFileWithProgress(file, prompt);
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
    const uploadInput = form.elements.namedItem('file-upload') as HTMLInputElement;
    if(uploadInput) uploadInput.value = '';
    setFiles([]);
  };

  const uploadFileWithProgress = (file: File, prompt?: string): Promise<UploadResult> => {
    return new Promise((resolve, reject) => {
        const formData = new FormData();
        formData.append('file', file);
        if (prompt) {
            formData.append('prompt', prompt);
        }

        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
            if (event.lengthComputable) {
                const percentComplete = Math.round((event.loaded / event.total) * 100);
                setUploadProgress(percentComplete);
            }
        });

        xhr.addEventListener('load', () => {
             setUploadProgress(100);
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

        xhr.addEventListener('error', () => reject(new Error('A network error occurred during the upload.')));
        xhr.addEventListener('abort', () => reject(new Error('The upload was aborted.')));

        xhr.open('POST', '/api/upload');
        xhr.send(formData);
    });
  }

  // --- QR Generator Functions ---

  const generateQR = () => {
    if (!isQrScriptLoaded || !window.QRious) return;
    if (!qrText.trim()) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please enter text or URL for the QR code.' });
        return;
    }
    setIsGenerating(true);
    const qrContainer = document.getElementById('qrcode');
    if(qrContainer) qrContainer.innerHTML = '';
    
    try {
        const qr = new window.QRious({
            element: document.createElement('canvas'),
            value: qrText,
            size: qrSize,
            level: qrErrorLevel,
            background: 'white',
            foreground: 'black'
        });

        qrCanvasRef.current = qr.canvas;
        if(qrContainer) qrContainer.appendChild(qr.canvas);
        
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        toast({ variant: 'destructive', title: 'QR Generation Failed', description: message });
    } finally {
      setIsGenerating(false);
    }
  }

  const handleUploadQrCode = async () => {
    if (!qrCanvasRef.current) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please generate a QR code first.' });
      return;
    }
    if (!selectedProfile) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a profile to assign the QR code to.' });
      return;
    }

    setLoading(true);
    setUploadResults([]);

    qrCanvasRef.current.toBlob(async (blob) => {
      if (!blob) {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not create image from QR code.' });
        setLoading(false);
        return;
      }
      
      const member = teamMembers.find(m => m.slug === selectedProfile);
      const filename = `${selectedProfile}-qrcode.png`;
      const qrFile = new File([blob], filename, { type: 'image/png' });
      const prompt = `This is a QR code for team member: ${member?.name || selectedProfile}`;

      try {
        const result = await uploadFileWithProgress(qrFile, prompt);
        setUploadResults([{ ...result, fileName: filename }]);
        toast({ title: 'Upload Complete!', description: result.message });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'An unknown error occurred.';
        setUploadResults([{ fileName: filename, success: false, message }]);
        toast({ variant: 'destructive', title: 'Upload Failed', description: message });
      } finally {
        setLoading(false);
      }
    }, 'image/png');
  }

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js"
        onLoad={() => setQrScriptLoaded(true)}
      />
      <div className="container mx-auto py-12">
        <Tabs defaultValue="file-upload" className="w-full max-w-2xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="file-upload">
              <UploadCloud className="mr-2 h-5 w-5"/> Smart File Upload
            </TabsTrigger>
            <TabsTrigger value="qr-generator">
              <QrCode className="mr-2 h-5 w-5"/> QR Code Generator
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="file-upload">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Smart File Upload</CardTitle>
                <CardDescription>Upload images and our AI will automatically classify and place them. Use the prompt for context (e.g., "main company logo").</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="file-upload">Files</Label>
                    <Input
                      id="file-upload"
                      name="file-upload"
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
                      placeholder="e.g., 'A photo of a new roof installation' or 'Company logo'"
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
          </TabsContent>

          <TabsContent value="qr-generator">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Profile QR Code Generator</CardTitle>
                <CardDescription>Generate a QR code and assign it to a team member's profile.</CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="qrText">Text or URL to Encode</Label>
                        <Textarea
                            id="qrText"
                            value={qrText}
                            onChange={(e) => setQrText(e.target.value)}
                            placeholder="e.g., https://yoursite.com/team/member-slug"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="qrSize">Size</Label>
                            <Select value={String(qrSize)} onValueChange={(v) => setQrSize(Number(v))}>
                                <SelectTrigger id="qrSize"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="200">200x200</SelectItem>
                                    <SelectItem value="300">300x300</SelectItem>
                                    <SelectItem value="400">400x400</SelectItem>
                                    <SelectItem value="500">500x500</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="errorLevel">Error Correction</Label>
                             <Select value={qrErrorLevel} onValueChange={setQrErrorLevel}>
                                <SelectTrigger id="errorLevel"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="L">Low (~7%)</SelectItem>
                                    <SelectItem value="M">Medium (~15%)</SelectItem>
                                    <SelectItem value="Q">Quartile (~25%)</SelectItem>
                                    <SelectItem value="H">High (~30%)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <Button onClick={generateQR} className="w-full" disabled={!isQrScriptLoaded || isGenerating}>
                        {isGenerating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Generate QR Code'}
                    </Button>

                    <div id="qrcode" className="mx-auto my-4 p-4 bg-muted/50 rounded-lg border-2 border-dashed h-[320px] w-[320px] flex items-center justify-center">
                        {!isQrScriptLoaded && <p className="text-muted-foreground text-sm">Loading generator...</p>}
                    </div>

                    <div className="space-y-2">
                         <Label htmlFor="profile-select">Assign to Profile</Label>
                         <Select value={selectedProfile} onValueChange={setSelectedProfile}>
                            <SelectTrigger id="profile-select">
                                <SelectValue placeholder="Select a team member..." />
                            </SelectTrigger>
                            <SelectContent>
                                {teamMembers.map(member => (
                                    <SelectItem key={member.slug} value={member.slug}>{member.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                     {loading && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span>Uploading QR code...</span>
                            </div>
                            <Progress value={uploadProgress} />
                        </div>
                    )}

                    {uploadResults.length > 0 && !loading && (
                        <div className="space-y-2">
                          <h3 className="font-semibold">Upload Result</h3>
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
                    
                    <Button onClick={handleUploadQrCode} className="w-full" disabled={loading || !selectedProfile || !qrCanvasRef.current}>
                        {loading ? 'Uploading...' : <><UploadCloud className="mr-2 h-5 w-5" /> Upload for Profile</>}
                    </Button>

                 </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

declare global {
    interface Window {
        QRious: any;
    }
}

    
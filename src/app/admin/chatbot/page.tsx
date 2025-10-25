
'use client';

import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Loader2, Save, UploadCloud, FileText, Trash2, Eye, EyeOff } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { getChatbotFeatureState, setChatbotFeatureState } from '@/app/admin/goat/actions';
import {
  getChatbotPrompt,
  saveChatbotPrompt,
  getTrainingFiles,
  uploadTrainingFile,
  deleteTrainingFile
} from './actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ManageChatbotPage() {
  const { toast } = useToast();
  const [prompt, setPrompt] = useState('');
  const [trainingFiles, setTrainingFiles] = useState<string[]>([]);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [loadingPrompt, setLoadingPrompt] = useState(true);
  const [savingPrompt, setSavingPrompt] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isChatbotEnabled, setIsChatbotEnabled] = useState(false);
  const [isLoadingToggle, setIsLoadingToggle] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoadingPrompt(true);
      setIsLoadingToggle(true);
      const [promptData, filesData, chatbotState] = await Promise.all([
        getChatbotPrompt(),
        getTrainingFiles(),
        getChatbotFeatureState()
      ]);
      setPrompt(promptData);
      setTrainingFiles(filesData);
      setIsChatbotEnabled(chatbotState.isEnabled);
      setLoadingPrompt(false);
      setIsLoadingToggle(false);
    }
    loadData();
  }, []);

  const handleSavePrompt = async () => {
    setSavingPrompt(true);
    const result = await saveChatbotPrompt(prompt);
    if (result.success) {
      toast({ title: 'Success', description: result.message });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.message });
    }
    setSavingPrompt(false);
  };

  const handleFileUpload = async () => {
    if (!fileToUpload) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', fileToUpload);
    const result = await uploadTrainingFile(formData);
    if (result.success) {
      toast({ title: 'Success', description: result.message });
      setTrainingFiles(prev => [...prev, fileToUpload.name].sort());
      setFileToUpload(null);
      if(fileInputRef.current) fileInputRef.current.value = '';
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.message });
    }
    setUploading(false);
  };

  const handleDeleteFile = async (fileName: string) => {
    const result = await deleteTrainingFile(fileName);
     if (result.success) {
      toast({ title: 'Success', description: result.message });
      setTrainingFiles(prev => prev.filter(f => f !== fileName));
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.message });
    }
  }

  const handleToggle = async (checked: boolean) => {
    setIsChatbotEnabled(checked);
    const result = await setChatbotFeatureState(checked);
    if (result.success) {
      toast({
        title: 'Success',
        description: result.message,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.message,
      });
      // Revert state on failure
      setIsChatbotEnabled(!checked);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Train Chatbot
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Update the chatbot's knowledge base, core instructions, and visibility.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Chatbot Visibility</CardTitle>
                    <CardDescription>Use this toggle to show or hide the chatbot from the public website.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoadingToggle ? (
                        <Loader2 className="h-6 w-6 animate-spin"/>
                    ) : (
                        <div className="flex items-center space-x-2">
                            <Switch
                                id="chatbot-feature-toggle"
                                checked={isChatbotEnabled}
                                onCheckedChange={handleToggle}
                            />
                            <Label htmlFor="chatbot-feature-toggle" className="flex items-center gap-2">
                                {isChatbotEnabled ? <Eye className="h-4 w-4"/> : <EyeOff className="h-4 w-4"/>}
                                {isChatbotEnabled ? 'Visible to Public' : 'Hidden from Public'}
                            </Label>
                        </div>
                    )}
                </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Chatbot Core Prompt</CardTitle>
                <CardDescription>
                  This is the main set of instructions the chatbot follows. Define its personality, key information, and rules here.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loadingPrompt ? (
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                ) : (
                  <div className="space-y-4">
                    <Textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="min-h-[400px] font-mono text-sm"
                      placeholder="Enter the chatbot's system prompt..."
                    />
                    <Button onClick={handleSavePrompt} disabled={savingPrompt}>
                      {savingPrompt ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                      Save Prompt
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Training Documents</CardTitle>
              <CardDescription>
                Upload files (.txt, .html, .pdf, images) to provide the chatbot with additional context it can reference.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div>
                  <Label htmlFor="training-file">Upload New Document</Label>
                  <div className="flex gap-2 mt-2">
                    <Input id="training-file" type="file" ref={fileInputRef} onChange={(e) => setFileToUpload(e.target.files?.[0] || null)} />
                    <Button onClick={handleFileUpload} disabled={uploading || !fileToUpload}>
                      {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <UploadCloud className="h-5 w-5" />}
                    </Button>
                  </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Uploaded Files:</h4>
                {trainingFiles.length > 0 ? (
                  <ul className="space-y-2">
                    {trainingFiles.map(file => (
                      <li key={file} className="flex items-center justify-between bg-muted p-2 rounded-md">
                        <div className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm font-medium">{file}</span>
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                              <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>This will permanently delete the training document: <strong>{file}</strong></AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteFile(file)}>Delete</AlertDialogAction>
                              </AlertDialogFooter>
                          </AlertDialogContent>
                      </AlertDialog>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No training documents uploaded.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

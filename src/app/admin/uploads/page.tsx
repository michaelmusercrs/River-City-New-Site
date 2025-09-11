

'use client';

import { useState, useRef, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CheckCircle, UploadCloud, XCircle, Loader2, Sparkles, Image as ImageIcon, User } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { uploadFile } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { blogPosts } from '@/lib/blog-data';
import { teamMembers } from '@/lib/team-data-client';

type UploadResult = {
  fileName: string;
  success: boolean;
  message: string;
  path?: string;
  prompt?: string;
};

const websiteImageSlots = [
    { label: "Main Logo (Header/Footer)", value: "main-logo" },
    { label: "Homepage Hero Image", value: "hero-main" },
    { label: "Homepage About Teaser", value: "about-teaser" },
    { label: "About Page - Owners", value: "about-owners" },
    { label: "Services - Residential", value: "service-residential" },
    { label: "Services - Commercial", value: "service-commercial" },
    { label: "Services - Storm Damage", value: "service-storm" },
    { label: "Services - Chimney", value: "service-chimney" },
    { label: "Services - LeafX Gutter", value: "service-leafx" },
    { label: "Cert - Owens Corning", value: "cert-owens-corning" },
    { label: "Cert - IKO", value: "cert-iko" },
    { label: "Cert - IKO CodePlus", value: "cert-iko-codeplus" },
    { label: "Cert - BBB", value: "cert-bbb" },
    { label: "Cert - Google Guaranteed", value: "cert-google" },
    { label: "Cert - Boral", value: "cert-boral" },
    { label: "Cert - PROCAT", value: "cert-procat" },
];

const blogImageSlots = blogPosts.map(post => ({
    label: post.title,
    value: `blog-${post.slug}`
}));

const teamProfileSlots = teamMembers.map(member => ({
    label: member.name,
    value: `profile-${member.slug}`
}));


export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
      setUploadResult(null);
    }
  };

  const handleFormSubmit = async (formData: FormData) => {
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
      setFile(null);
      if(fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const onFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    handleFormSubmit(formData);
  }

  const handleTabChange = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container mx-auto py-12">
        <div className="w-full max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold flex items-center gap-2">
                        <UploadCloud className="h-8 w-8 text-primary"/>
                        File Uploads
                    </CardTitle>
                    <CardDescription>
                        Use "Website Slots" for specific images like logos, page banners, or team photos. Use "Smart Upload" for general project photos.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="slots" onValueChange={handleTabChange}>
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="slots"><ImageIcon className="mr-2"/> Website Slots</TabsTrigger>
                            <TabsTrigger value="ai"><Sparkles className="mr-2"/> Smart Upload</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="slots" className="pt-4">
                            <form ref={formRef} onSubmit={onFormSubmit} className="space-y-6">
                                <Card className="bg-muted/50">
                                    <CardContent className="pt-6 space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="imageSlot">Target Image Slot</Label>
                                            <Select name="imageSlot" required>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a destination for the image..." />
                                                </SelectTrigger>
                                                <SelectContent className="max-h-96">
                                                    <SelectGroup>
                                                        <SelectLabel><User className="inline-block h-4 w-4 mr-2"/>Team Member Profiles</SelectLabel>
                                                        {teamProfileSlots.map(slot => (
                                                            <SelectItem key={slot.value} value={slot.value}>{slot.label}</SelectItem>
                                                        ))}
                                                    </SelectGroup>
                                                    <SelectGroup>
                                                        <SelectLabel><ImageIcon className="inline-block h-4 w-4 mr-2"/>Website Images</SelectLabel>
                                                        {websiteImageSlots.map(slot => (
                                                            <SelectItem key={slot.value} value={slot.value}>{slot.label}</SelectItem>
                                                        ))}
                                                    </SelectGroup>
                                                     <SelectGroup>
                                                        <SelectLabel>Blog Post Images</SelectLabel>
                                                        {blogImageSlots.map(slot => (
                                                            <SelectItem key={slot.value} value={slot.value}>{slot.label}</SelectItem>
                                                        ))}
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                            <p className="text-xs text-muted-foreground">Select where this image should be placed. This will overwrite any existing image in that slot.</p>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="slot-file">Image File</Label>
                                            <Input id="slot-file" name="file" type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/mp4,.pdf,.doc,.docx" />
                                        </div>
                                    </CardContent>
                                </Card>
                                <Button type="submit" className="w-full" disabled={loading || !file}>
                                    {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin"/> Uploading...</> : <><UploadCloud className="mr-2 h-5 w-5"/> Upload to Slot</>}
                                </Button>
                            </form>
                        </TabsContent>
                        
                        <TabsContent value="ai" className="pt-4">
                             <form ref={formRef} onSubmit={onFormSubmit} className="space-y-6">
                                <Card className="bg-muted/50">
                                    <CardContent className="pt-6 space-y-4">
                                         <div className="space-y-2">
                                            <Label htmlFor="ai-file">Image for AI Classification</Label>
                                            <Input id="ai-file" name="file" type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/mp4,.pdf,.doc,.docx" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="prompt">AI Prompt (Optional)</Label>
                                            <Textarea id="prompt" name="prompt" placeholder="e.g., 'A photo of a new roof installation' or 'Company logo for social media'" />
                                            <p className="text-xs text-muted-foreground">Provide context for the AI. This is useful for general project photos for a gallery.</p>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Button type="submit" className="w-full" disabled={loading || !file}>
                                    {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin"/> Uploading...</> : <><Sparkles className="mr-2 h-5 w-5"/> Upload with AI</>}
                                </Button>
                             </form>
                        </TabsContent>
                    </Tabs>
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


'use client';

import { useState, useRef, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CheckCircle, UploadCloud, XCircle, Loader2, Sparkles, Image as ImageIcon, User, Video } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { uploadFile } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { blogPosts } from '@/lib/blog-data';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

type UploadResult = {
  fileName: string;
  success: boolean;
  message: string;
  path?: string;
  prompt?: string;
};

const websiteImageSlots = [
    { label: "Main Logo (Header/Footer)", value: "main-logo" },
    { label: "Homepage Hero Video", value: "hero-video" },
    { label: "Homepage About Teaser Video", value: "about-teaser-video" },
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
    { label: "IKO CodePlus Page Logo", value: "iko-codeplus-logo" },
    { label: "IKO Class 3 Hail Image", value: "iko-class3-hail" },
    { label: "IKO Class 4 Hail Image", value: "iko-class4-hail" },
];

const blogImageSlots = blogPosts.map(post => ({
    label: post.title,
    value: `blog-${post.slug}`
}));


export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const selectedMedia = useMemo(() => {
    if (!selectedSlot) return null;

    if (selectedSlot.startsWith('blog-')) {
        const slug = selectedSlot.replace('blog-', '');
        const post = blogPosts.find(p => p.slug === slug);
        return post ? { src: post.image, type: 'image' } : null;
    }

    const slotData = placeholderImages[selectedSlot as keyof typeof placeholderImages];
    if (slotData) {
        const isVideo = slotData.src.endsWith('.mp4');
        return { src: slotData.src, type: isVideo ? 'video' : 'image' };
    }
    
    return null;
  }, [selectedSlot]);
  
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
    if(selectedSlot) {
        formData.set('imageSlot', selectedSlot);
    }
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
                        Media Manager
                    </CardTitle>
                    <CardDescription>
                        Use "Website Slots" for specific images and videos like logos or page banners. Use "Smart Upload" for general project photos. To manage team member photos, please go to the "Manage Profiles" page.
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
                                            <Label htmlFor="imageSlot">Target Slot</Label>
                                            <Select name="imageSlot" required onValueChange={setSelectedSlot}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a destination for the file..." />
                                                </SelectTrigger>
                                                <SelectContent className="max-h-96">
                                                    <SelectGroup>
                                                        <SelectLabel><ImageIcon className="inline-block h-4 w-4 mr-2"/>Website Files</SelectLabel>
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
                                            <p className="text-xs text-muted-foreground">Select where this file should be placed. This will overwrite any existing file in that slot.</p>
                                        </div>

                                        {selectedMedia && selectedMedia.src && (
                                            <div>
                                                <Label>Current Media</Label>
                                                <div className="mt-2 border rounded-lg p-2 bg-background flex items-center justify-center">
                                                    {selectedMedia.type === 'video' ? (
                                                        <div className="text-center">
                                                            <Video className="h-16 w-16 mx-auto text-muted-foreground"/>
                                                            <p className="text-sm text-muted-foreground mt-2">Current video: <span className="font-mono">{selectedMedia.src}</span></p>
                                                        </div>
                                                    ) : (
                                                        <Image 
                                                            src={selectedMedia.src}
                                                            alt={`Preview for ${selectedSlot}`}
                                                            width={200}
                                                            height={120}
                                                            className="object-contain rounded-md"
                                                            key={selectedMedia.src}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            <Label htmlFor="slot-file">New File</Label>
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
                                            <Label htmlFor="ai-file">File for AI Classification</Label>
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


'use client';

import { useState, useRef, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CheckCircle, UploadCloud, XCircle, Loader2, User, Image as ImageIcon, Sparkles } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import type { TeamMember } from '@/lib/team-data';
import { blogPosts } from '@/lib/blog-data';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { uploadFile } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { teamMembers } from '@/lib/team-data-client';

type UploadResult = {
  fileName: string;
  success: boolean;
  message: string;
  path?: string;
  prompt?: string;
};

const imageSlots = {
  "Branding": [
      { value: "main-logo", label: "Main Company Logo (logo.png)" }
  ],
  "Homepage": [
    { value: "hero-main", label: "Hero Background" },
    { value: "about-teaser", label: "About Us Teaser Image" },
  ],
  "About Page": [
    { value: "about-owners", label: "Owners (Michael & Chris)" },
    { value: "cert-owens-corning", label: "Owens Corning Logo" },
    { value: "cert-iko", label: "IKO RoofPro Logo" },
    { value: "cert-boral", label: "Boral Roofing Logo" },
    { value: "cert-boral-steel", label: "Boral Steel Logo" },
    { value: "cert-bbb", label: "BBB Logo" },
    { value: "cert-google", label: "Google Guaranteed Logo" },
  ],
  "Services Page": [
    { value: "service-residential", label: "Residential Replacement" },
    { value: "service-commercial", label: "Commercial Roofing" },
    { value: "service-storm", label: "Storm & Hail Damage" },
    { value: "service-chimney", label: "Chimney Services" },
    { value: "service-leafx", label: "LeafX Gutters" },
  ],
  "Blog Posts": blogPosts.map(p => ({ value: `blog-${p.slug}`, label: p.title })),
};

function ExistingImagePreview({ imagePath }: { imagePath: string | null }) {
    if (!imagePath) {
        return <p className="text-sm text-muted-foreground mt-2">No current image for this slot.</p>;
    }
    return (
        <div className="mt-4 border rounded-lg p-2 bg-muted/50">
            <p className="text-sm font-medium mb-2">Current Image:</p>
            <div className="relative w-full h-32">
                <Image
                    src={`${imagePath}?t=${new Date().getTime()}`} // Add timestamp to break cache
                    alt="Current image preview"
                    fill
                    className="object-contain rounded-md"
                />
            </div>
        </div>
    );
}


export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [selectedProfile, setSelectedProfile] = useState('');
  
  const [slotFile, setSlotFile] = useState<File | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('');

  const [aiFile, setAiFile] = useState<File | null>(null);
  
  const [currentProfileImage, setCurrentProfileImage] = useState<string | null>(null);
  const [currentSlotImage, setCurrentSlotImage] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  
  const [allMembers, setAllMembers] = useState<TeamMember[]>([]);
  useEffect(() => {
    // This is now a client-side friendly import
    const members = teamMembers.sort((a,b) => a.displayOrder - b.displayOrder);
    setAllMembers(members);
  }, []);

  useEffect(() => {
    async function fetchImage(slug: string, setter: React.Dispatch<React.SetStateAction<string | null>>) {
        setter(null); // Reset on change
        if (!slug) return;
        
        const extensions = ['png', 'jpg', 'jpeg', 'webp', 'gif'];
        let foundImage: string | null = null;

        for (const ext of extensions) {
            const url = slug === 'main-logo' ? `/logo.png` : `/uploads/${slug}.${ext}`;
            try {
                const res = await fetch(url, { method: 'HEAD' });
                if (res.ok) {
                    foundImage = url;
                    break;
                }
            } catch (e) { /* ignore */ }
        }
        setter(foundImage);
    }
    
    if (selectedProfile) fetchImage(selectedProfile, setCurrentProfileImage);
    if (selectedSlot) fetchImage(selectedSlot, setCurrentSlotImage);

  }, [selectedProfile, selectedSlot]);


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
      // Reset all form states
      formRef.current?.reset();
      setProfileFile(null); setSelectedProfile('');
      setSlotFile(null); setSelectedSlot('');
      setAiFile(null);
    }
  };

  const onProfileSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedProfile) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a team member.' });
      return;
    }
    const formData = new FormData(event.currentTarget);
    handleFormSubmit(formData, profileFile);
  }

  const onSlotSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSlot) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select an image slot.' });
      return;
    }
    const formData = new FormData(event.currentTarget);
    handleFormSubmit(formData, slotFile);
  }
  
  const onAiSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    handleFormSubmit(formData, aiFile);
  }


  return (
    <div className="container mx-auto py-12">
      <Tabs defaultValue="profile-photo" className="w-full max-w-2xl mx-auto">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile-photo"><User className="mr-2 h-5 w-5" /> Profile Photo</TabsTrigger>
          <TabsTrigger value="image-slots"><ImageIcon className="mr-2 h-5 w-5" /> Website Slots</TabsTrigger>
          <TabsTrigger value="ai-upload"><Sparkles className="mr-2 h-5 w-5" /> Smart Upload</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile-photo">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">Upload Profile Photo</CardTitle>
              <CardDescription>Update a team member's profile picture. This ensures it's named and placed correctly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} onSubmit={onProfileSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="profile-select">Assign to Profile</Label>
                  <Select value={selectedProfile} onValueChange={setSelectedProfile} name="teamMemberSlug">
                    <SelectTrigger id="profile-select"><SelectValue placeholder="Select a team member..." /></SelectTrigger>
                    <SelectContent>
                      {allMembers.map(member => (
                        <SelectItem key={member.slug} value={member.slug}>{member.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                   {selectedProfile && <ExistingImagePreview imagePath={currentProfileImage} />}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-file">Photo</Label>
                  <Input id="profile-file" name="file" type="file" onChange={handleFileChange(setProfileFile)} accept="image/png, image/jpeg, image/gif, image/webp" />
                </div>
                <Button type="submit" className="w-full" disabled={loading || !profileFile || !selectedProfile}>
                  {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin"/> Updating...</> : <><User className="mr-2 h-5 w-5"/> Update Profile Photo</>}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="image-slots">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">Upload to Website Image Slot</CardTitle>
              <CardDescription>Replace a specific image on your website. Selecting a slot will show you the current image before you upload.</CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} onSubmit={onSlotSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="slot-select">Image Slot</Label>
                  <Select value={selectedSlot} onValueChange={setSelectedSlot} name="imageSlot">
                    <SelectTrigger id="slot-select"><SelectValue placeholder="Select an image slot..." /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(imageSlots).map(([group, options]) => (
                        <SelectGroup key={group}>
                          <SelectLabel>{group}</SelectLabel>
                          {options.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectGroup>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedSlot && <ExistingImagePreview imagePath={currentSlotImage} />}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slot-file">Image File</Label>
                  <Input id="slot-file" name="file" type="file" onChange={handleFileChange(setSlotFile)} accept="image/png, image/jpeg, image/gif, image/webp" />
                </div>
                <Button type="submit" className="w-full" disabled={loading || !slotFile || !selectedSlot}>
                  {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin"/> Uploading...</> : <><ImageIcon className="mr-2 h-5 w-5"/> Upload to Slot</>}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-upload">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">Smart AI Upload</CardTitle>
              <CardDescription>For general project images not tied to a specific slot. Use a descriptive prompt for best results.</CardDescription>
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
        </TabsContent>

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
                  For general images uploaded with AI, you can reference them using the 'Saved to' path. For example, in a blog post's `image` field, you would use `{uploadResult.path}`.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </Tabs>
    </div>
  );
}

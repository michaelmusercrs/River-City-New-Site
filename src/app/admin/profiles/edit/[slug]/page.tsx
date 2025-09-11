

"use client"

import { useState, useEffect, useRef } from 'react';
import type { TeamMember, ProjectPhoto } from '@/lib/team-data-client';
import { teamCategories, teamPositions, getTeamMemberBySlug } from '@/lib/team-data-client';
import { notFound, useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateTeamMember, uploadProfileImage, deleteProjectPhoto } from '../../actions';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { proofreadText, ProofreadTextOutput } from '@/ai/flows/proofread-text-flow';
import { uploadFile } from '@/app/admin/uploads/actions';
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
} from "@/components/ui/alert-dialog"
import { Loader2, Sparkles, Image as ImageIcon, Trash2, Upload, Car, PlusCircle } from 'lucide-react';
import { DiffEditor } from '@monaco-editor/react';
import Image from 'next/image';

function ImageUploader({ title, imageType, currentImageUrl, slug, onUploadComplete }: { title: string, imageType: 'profile' | 'truck', currentImageUrl?: string, slug: string, onUploadComplete: (path: string) => void }) {
    const { toast } = useToast();
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            setFile(event.target.files[0]);
        }
    };
    
    const handleSubmit = async () => {
        if (!file) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('slug', slug);
        formData.append('imageType', imageType);
        
        try {
            const result = await uploadProfileImage(formData);
            if (result.success && result.path) {
                toast({ title: 'Success', description: result.message });
                onUploadComplete(result.path);
                setFile(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
            } else {
                toast({ variant: 'destructive', title: 'Error', description: result.message });
            }
        } catch (e) {
             toast({ variant: 'destructive', title: 'Error', description: 'Upload failed.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    {imageType === 'profile' ? <ImageIcon/> : <Car/>}
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {currentImageUrl ? (
                    <div className="relative w-full h-40 border rounded-lg overflow-hidden">
                        <Image src={`${currentImageUrl}?t=${new Date().getTime()}`} alt={`Current ${title}`} layout="fill" objectFit="contain" />
                    </div>
                ) : <p className="text-sm text-muted-foreground">No image uploaded.</p>}
                 <Input type="file" onChange={handleFileChange} accept="image/*" ref={fileInputRef}/>
            </CardContent>
            <CardFooter>
                 <Button onClick={handleSubmit} disabled={!file || loading} className="w-full">
                    {loading ? <Loader2 className="animate-spin" /> : <><Upload className="mr-2"/> {currentImageUrl ? 'Replace' : 'Upload'} Image</>}
                </Button>
            </CardFooter>
        </Card>
    );
}

function ProjectPhotosManager({ slug, photos, onUpdate }: { slug: string; photos: ProjectPhoto[]; onUpdate: (photos: ProjectPhoto[]) => void }) {
    const { toast } = useToast();
    const [file, setFile] = useState<File | null>(null);
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAddPhoto = async () => {
        if (!file) return;
        setLoading(true);

        const formData = new FormData();
        formData.append('file', file);
        formData.append('prompt', `Project photo for ${slug}: ${description}`);

        try {
            const result = await uploadFile(formData);
            if (result.success && result.path) {
                const newPhoto: ProjectPhoto = { url: result.path, description };
                onUpdate([...photos, newPhoto]);
                toast({ title: 'Success', description: 'Project photo added.' });
                setFile(null);
                setDescription('');
                if (fileInputRef.current) fileInputRef.current.value = '';
            } else {
                toast({ variant: 'destructive', title: 'Error', description: result.message });
            }
        } catch (e) {
            toast({ variant: 'destructive', title: 'Error', description: 'Upload failed.' });
        } finally {
            setLoading(false);
        }
    };
    
    const handleDeletePhoto = async (photoUrl: string) => {
        const result = await deleteProjectPhoto(slug, photoUrl);
        if(result.success){
            onUpdate(photos.filter(p => p.url !== photoUrl));
            toast({ title: 'Success', description: result.message });
        } else {
            toast({ variant: 'destructive', title: 'Error', description: result.message });
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Project Photos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {photos.map((photo, index) => (
                        <div key={index} className="relative group border rounded-lg overflow-hidden">
                           <Image src={`${photo.url}?t=${new Date().getTime()}`} alt={photo.description} width={200} height={200} className="object-cover w-full aspect-square" />
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-between">
                                <p className="text-white text-xs line-clamp-3">{photo.description}</p>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive" size="sm" className="w-full">
                                            <Trash2 className="mr-2 h-4 w-4"/> Delete
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                            <AlertDialogDescription>This action cannot be undone. This will permanently delete the project photo.</AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleDeletePhoto(photo.url)}>Delete</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </div>
                    ))}
                </div>
                 <div className="p-4 border rounded-lg space-y-4 bg-muted/30">
                     <h4 className="font-semibold text-md">Add New Photo</h4>
                    <Input type="file" ref={fileInputRef} onChange={(e) => setFile(e.target.files?.[0] || null)} accept="image/*" />
                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description..." />
                    <Button onClick={handleAddPhoto} disabled={!file || loading}><PlusCircle className="mr-2"/> Add Photo</Button>
                </div>
            </CardContent>
        </Card>
    )
}


export default function EditProfileForm() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const { toast } = useToast();
  
  const [member, setMember] = useState<TeamMember | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [isProofreading, setIsProofreading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [availablePositions, setAvailablePositions] = useState<string[]>([]);
  const [proofreadData, setProofreadData] = useState<ProofreadTextOutput | null>(null);
  
  useEffect(() => {
    // Correctly fetch data on the client side after the component mounts
    const initialMember = getTeamMemberBySlug(slug);
    setMember(initialMember);
    setInitialLoad(false);
  }, [slug]);
  
  useEffect(() => {
      if(member?.category) {
          setAvailablePositions(teamPositions[member.category] || []);
      }
  }, [member?.category]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(event.currentTarget);
      const result = await updateTeamMember(formData);

      if (result.success) {
        toast({
          title: 'Success!',
          description: 'Team member profile has been updated.',
        });
        // Refetch after saving to get the possibly updated displayOrder
        router.refresh(); 
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleProofreadClick = async () => {
    if (!member?.bio) {
      toast({ variant: 'destructive', title: 'No Bio', description: 'There is no biography to proofread.' });
      return;
    };

    setIsProofreading(true);
    setProofreadData(null);
    try {
      const result = await proofreadText(member.bio);
      if (result.correctedText.trim() === member.bio.trim()) {
        toast({ title: 'No Changes Needed', description: 'The AI found no corrections to make.' });
      } else {
         setProofreadData(result);
      }
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'AI Proofread Failed',
        description: 'Could not get AI suggestions.',
      });
    } finally {
      setIsProofreading(false);
    }
  }

  const handleAcceptSuggestion = () => {
    if (proofreadData && member) {
      setMember({...member, bio: proofreadData.correctedText});
      setProofreadData(null);
      toast({ title: 'Suggestion Applied', description: 'Click "Save Changes" to finalize.' });
    }
  }
  
  const handleRejectSuggestion = () => {
    setProofreadData(null);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const isNumber = ['displayOrder'].includes(name);
    setMember(prev => prev ? { ...prev, [name]: isNumber ? parseInt(value) || 0 : value } : undefined);
  }
  
  const handleSelectChange = (name: string, value: string) => {
    setMember(prev => {
        if (!prev) return undefined;
        if(name === 'category'){
            const newCategory = value as TeamMember['category'];
            const newPositions = teamPositions[newCategory] || [];
            const newPosition = newPositions.includes(prev.position) ? prev.position : newPositions[0] || '';
            return {...prev, category: newCategory, position: newPosition };
        }
        return {...prev, [name]: value };
    });
  }

  const handleImageUploadComplete = (imageType: 'profile' | 'truck') => (path: string) => {
     setMember(prev => prev ? { ...prev, [imageType === 'profile' ? 'profileImage' : 'truckImage']: path } : undefined);
  }
  
  const handleProjectPhotosUpdate = (photos: ProjectPhoto[]) => {
    setMember(prev => prev ? {...prev, projectPhotos: photos} : undefined);
    const form = document.getElementById('profile-form') as HTMLFormElement;
    const formData = new FormData(form);
    formData.set('projectPhotos', JSON.stringify(photos));
    // Immediately save this change
    updateTeamMember(formData).then(result => {
       if (!result.success) {
          toast({ variant: 'destructive', title: 'Error', description: result.message });
       }
    });
  };


  if (initialLoad) {
    return <div className="container mx-auto py-12">Loading...</div>;
  }

  if (!member) {
    notFound();
  }

  return (
    <div className="container mx-auto py-12">
      <div className="flex justify-end mb-4">
        <Button variant="outline" type="button" onClick={() => router.push('/admin/profiles')}>Back to Profiles</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Edit Profile: {member.name}</CardTitle>
              <CardDescription>Update the details and biography for this team member.</CardDescription>
            </CardHeader>
            <CardContent>
              <form id="profile-form" onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="slug" value={member.slug} />
                <input type="hidden" name="projectPhotos" value={JSON.stringify(member.projectPhotos || [])} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" name="name" value={member.name} onChange={handleInputChange} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="displayOrder">Display Order</Label>
                        <Input id="displayOrder" name="displayOrder" type="number" value={member.displayOrder} onChange={handleInputChange} required />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select name="category" value={member.category} onValueChange={(v) => handleSelectChange('category', v)} required>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {teamCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="position">Position</Label>
                        <Select name="position" value={member.position} onValueChange={(v) => handleSelectChange('position', v)} required>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {availablePositions.map(pos => <SelectItem key={pos} value={pos}>{pos}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {member.category === 'Regional Partner' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border rounded-lg bg-muted/50">
                        <div className="space-y-2">
                            <Label htmlFor="region">Region</Label>
                            <Input id="region" name="region" value={member.region || ''} onChange={handleInputChange} placeholder="e.g., Birmingham" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="launchDate">Launch Date</Label>
                            <Input id="launchDate" name="launchDate" value={member.launchDate || ''} onChange={handleInputChange} placeholder="e.g., Q4 2025"/>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="altEmail">Email</Label>
                        <Input id="altEmail" name="altEmail" type="email" value={member.altEmail} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" name="phone" type="tel" value={member.phone} onChange={handleInputChange} />
                    </div>
                </div>
                
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <Label htmlFor="bio">Biography</Label>
                        <Button variant="outline" size="sm" type="button" onClick={handleProofreadClick} disabled={isProofreading || !member.bio}>
                            {isProofreading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                            Proofread with AI
                        </Button>
                    </div>
                    <Textarea
                        id="bio"
                        name="bio"
                        value={member.bio}
                        onChange={handleInputChange}
                        className="min-h-[200px]"
                    />
                </div>

                <div className="flex justify-end gap-4">
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          
          <ProjectPhotosManager slug={slug} photos={member.projectPhotos || []} onUpdate={handleProjectPhotosUpdate} />

        </div>
        <div className="lg:col-span-1 space-y-8">
            <ImageUploader title="Profile Picture" imageType="profile" currentImageUrl={member.profileImage} slug={slug} onUploadComplete={handleImageUploadComplete('profile')} />
            <ImageUploader title="Truck Picture" imageType="truck" currentImageUrl={member.truckImage} slug={slug} onUploadComplete={handleImageUploadComplete('truck')} />
        </div>
      </div>
      
      {proofreadData && (
         <AlertDialog open={!!proofreadData} onOpenChange={(open) => !open && setProofreadData(null)}>
          <AlertDialogContent className="max-w-4xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary"/> AI Proofreading Suggestions</AlertDialogTitle>
              <AlertDialogDescription>
                We've reviewed the bio for grammar, spelling, and clarity. Here are our suggestions.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="mt-4 border rounded-lg overflow-hidden">
                <DiffEditor
                    height="40vh"
                    language="markdown"
                    original={member.bio}
                    modified={proofreadData.correctedText}
                    theme="vs-dark"
                    options={{ readOnly: true, renderSideBySide: true, wordWrap: 'on' }}
                />
            </div>
            <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-2">Summary of Changes:</h4>
                <p className="text-sm text-muted-foreground">{proofreadData.explanation}</p>
            </div>
            <AlertDialogFooter>
              <Button variant="outline" onClick={handleRejectSuggestion}>Discard</Button>
              <Button onClick={handleAcceptSuggestion}>Accept Suggestion</Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
}

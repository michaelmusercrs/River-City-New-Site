
"use client"

import { useState, useEffect } from 'react';
import type { TeamMember } from '@/lib/team-data-client';
import { teamCategories, teamPositions, getTeamMemberBySlug } from '@/lib/team-data-client';
import { notFound, useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateTeamMember } from '../../actions';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { proofreadText, ProofreadTextOutput } from '@/ai/flows/proofread-text-flow';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Loader2, Sparkles } from 'lucide-react';
import { DiffEditor } from '@monaco-editor/react';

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
    // getTeamMemberBySlug is now safe for client-side use
    const initialMember = getTeamMemberBySlug(slug);
    setMember(initialMember);
    setInitialLoad(false);
  }, [slug]);
  
  useEffect(() => {
      if(member?.category) {
          setAvailablePositions(teamPositions[member.category] || []);
      }
  }, [member?.category]);

  const handleFinalSubmit = async (formData: FormData) => {
    setLoading(true);
    try {
      const result = await updateTeamMember(formData);

      if (result.success) {
        toast({
          title: 'Success!',
          description: 'Team member profile has been updated.',
        });
        router.push('/admin/profiles');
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
      setProofreadData(null);
    }
  }

  const handleProofread = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!member?.bio) return;

    setIsProofreading(true);
    try {
      const result = await proofreadText(member.bio);
      setProofreadData(result);
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'AI Proofread Failed',
        description: 'Could not get AI suggestions. You can still save your changes.',
      });
      // If AI fails, we can just proceed to save.
      const formData = new FormData(event.currentTarget);
      handleFinalSubmit(formData);
    } finally {
      setIsProofreading(false);
    }
  }

  const handleAcceptSuggestion = () => {
    if (proofreadData && member) {
      const updatedMember = {...member, bio: proofreadData.correctedText};
      setMember(updatedMember);
      
      const form = document.getElementById('profile-form') as HTMLFormElement;
      const formData = new FormData(form);
      formData.set('bio', proofreadData.correctedText);
      handleFinalSubmit(formData);
    }
  }
  
  const handleRejectSuggestion = () => {
    const form = document.getElementById('profile-form') as HTMLFormElement;
    const formData = new FormData(form);
    handleFinalSubmit(formData);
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

  if (initialLoad) {
    return <div className="container mx-auto py-12">Loading...</div>;
  }

  if (!member) {
    notFound();
  }

  return (
    <div className="container mx-auto py-12">
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Edit Profile: {member.name}</CardTitle>
          <CardDescription>Update the details and biography for this team member.</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="profile-form" onSubmit={handleProofread} className="space-y-6">
            <input type="hidden" name="slug" value={member.slug} />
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
                    <Input id="altEmail" name="altEmail" type="email" value={member.altEmail} onChange={handleInputChange} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" value={member.phone} onChange={handleInputChange} required />
                </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="bio">Biography</Label>
                <Textarea
                    id="bio"
                    name="bio"
                    value={member.bio}
                    onChange={handleInputChange}
                    className="min-h-[200px]"
                    required
                />
            </div>

            <div className="flex justify-end gap-4">
                <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" disabled={loading || isProofreading}>
                    {isProofreading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {loading ? 'Saving...' : 'Save Changes'}
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      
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
              <AlertDialogCancel onClick={handleRejectSuggestion}>Keep Original & Save</AlertDialogCancel>
              <AlertDialogAction onClick={handleAcceptSuggestion}>Accept & Save</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
}

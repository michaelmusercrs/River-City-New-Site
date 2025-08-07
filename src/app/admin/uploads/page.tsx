
'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { uploadFile } from './actions';
import { teamMembers } from '@/lib/team-data';

export default function FileUploadPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [imageType, setImageType] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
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

    try {
      const formData = new FormData(event.currentTarget);
      
      const result = await uploadFile(formData);

      if (result.success) {
        toast({
          title: 'Success!',
          description: `File uploaded successfully. Path: ${result.path}`,
        });
        // Reset form
        const form = event.target as HTMLFormElement;
        form.reset();
        setFile(null);
        setImageType('');
      } else {
        toast({
          variant: 'destructive',
          title: 'Upload Failed',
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
  };

  return (
    <div className="container mx-auto py-12">
       <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Upload a File</CardTitle>
          <CardDescription>Upload images and specify where they should be used on the website.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-type">Image Type</Label>
               <Select name="imageType" required onValueChange={setImageType}>
                <SelectTrigger id="image-type">
                  <SelectValue placeholder="Select where the image will go..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="team-profile">Team Member Profile</SelectItem>
                  <SelectItem value="blog-main">Blog Post Main Image</SelectItem>
                  <SelectItem value="logo">Company Logo</SelectItem>
                  <SelectItem value="general">General Project/Service Image</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {imageType === 'team-profile' && (
              <div className="space-y-2">
                <Label htmlFor="team-member">Team Member</Label>
                <Select name="teamMemberSlug" required>
                  <SelectTrigger id="team-member">
                    <SelectValue placeholder="Select a team member..." />
                  </SelectTrigger>
                  <SelectContent>
                    {teamMembers.map(member => (
                      <SelectItem key={member.slug} value={member.slug}>{member.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="file">File</Label>
              <Input
                id="file"
                name="file"
                type="file"
                required
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/gif, image/webp"
              />
            </div>
            
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Uploading...' : 'Upload File'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

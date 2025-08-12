
"use client"

import { useState } from 'react';
import { getTeamMemberBySlug, TeamMember } from '@/lib/team-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateTeamMember } from '../../actions';
import { useRouter } from 'next/navigation';

// This component needs to be synchronous on the server to fetch initial data.
// We can't call getTeamMemberBySlug in a "use client" component directly for the initial render.
// A common pattern is to have a parent server component fetch data and pass it to a client component.
// For simplicity here, we'll assume a wrapper passes the initial member data.
// In a real app, you might see: export default function EditPage({ params }) { const member = get...; return <EditProfileForm member={member} />}

export default function EditProfileForm({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  // Since we can't fetch asynchronously in a client component's initial render,
  // we have to do it this way. This is a limitation of this simplified structure.
  const initialMember = getTeamMemberBySlug(params.slug);

  const [member, setMember] = useState<TeamMember | undefined>(initialMember);
  const [loading, setLoading] = useState(false);

  if (!member) {
    // This will be caught by Next.js and render the not-found page.
    notFound();
  }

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
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMember(prev => prev ? { ...prev, [name]: value } : undefined);
  }

  return (
    <div className="container mx-auto py-12">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Edit Profile: {member.name}</CardTitle>
          <CardDescription>Update the details for this team member.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="hidden" name="slug" value={member.slug} />
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                value={member.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                name="role"
                value={member.role}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="altEmail">Email</Label>
              <Input
                id="altEmail"
                name="altEmail"
                type="email"
                value={member.altEmail}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={member.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="flex justify-end gap-4">
                <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

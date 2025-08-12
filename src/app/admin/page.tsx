
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, Users } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const cookieStore = cookies();
  const session = cookieStore.get('session');

  if (!session || session.value !== 'true') {
    redirect('/admin/login');
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Admin Dashboard
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Manage your website's content from one place.
        </p>
      </section>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link href="/admin/uploads">
          <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Upload className="h-8 w-8 text-primary" />
                <CardTitle>File Uploads</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Upload profile photos, logos, and project images.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/profiles">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <Users className="h-8 w-8 text-primary" />
                <CardTitle>Manage Profiles</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Edit team member information and bios.</p>
            </CardContent>
            </Card>
        </Link>
        <Link href="/admin/blog">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <FileText className="h-8 w-8 text-primary" />
                <CardTitle>Blog Posts</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Create and manage your blog articles.</p>
            </CardContent>
            </Card>
        </Link>
      </div>
    </div>
  );
}


import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, Users, Star, Bot, Award, Mail, BarChart, Terminal, Wand2, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Admin Dashboard
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Manage your website's content and settings from one place.
        </p>
      </section>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link href="/admin/editor">
          <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Wand2 className="h-8 w-8 text-primary" />
                <CardTitle>AI Site Editor</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Use AI to make changes to your website.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/training">
          <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <BookOpen className="h-8 w-8 text-primary" />
                <CardTitle>Training Center</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Learn how to manage your website's features.</p>
            </CardContent>
          </Card>
        </Link>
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
        <Link href="/admin/reviews">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <Star className="h-8 w-8 text-primary" />
                <CardTitle>Manage Reviews</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Add, edit, and assign customer testimonials.</p>
            </CardContent>
            </Card>
        </Link>
        <Link href="/admin/chatbot">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <Bot className="h-8 w-8 text-primary" />
                <CardTitle>Train Chatbot</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Update the chatbot's knowledge and instructions.</p>
            </CardContent>
            </Card>
        </Link>
         <Link href="/admin/goat">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <Award className="h-8 w-8 text-primary" />
                <CardTitle>Goat of the Week</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Manage nominations and voting for the weekly challenge.</p>
            </CardContent>
            </Card>
        </Link>
        <Link href="/admin/forms">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <Mail className="h-8 w-8 text-primary" />
                <CardTitle>Form Settings</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Configure contact form and other submission settings.</p>
            </CardContent>
            </Card>
        </Link>
         <Link href="/admin/analytics">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <BarChart className="h-8 w-8 text-primary" />
                <CardTitle>Analytics</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">View website traffic and user engagement.</p>
            </CardContent>
            </Card>
        </Link>
        <Link href="/admin/deployment">
            <Card className="hover:border-primary/50 transition-all cursor-pointer h-full">
            <CardHeader>
                <div className="flex items-center gap-4">
                <Terminal className="h-8 w-8 text-primary" />
                <CardTitle>Deployment</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Instructions for deploying and cloning your project.</p>
            </CardContent>
            </Card>
        </Link>
      </div>
    </div>
  );
}

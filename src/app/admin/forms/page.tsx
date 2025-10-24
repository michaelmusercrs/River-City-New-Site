
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save } from 'lucide-react';

export default function FormSettingsPage() {
    const { toast } = useToast();
    const [formspreeUrl, setFormspreeUrl] = useState('');
    const [saving, setSaving] = useState(false);

    // In a real app, this data would be fetched from a database.
    // We're just using local state for now.

    const handleSave = async () => {
        setSaving(true);
        // Simulate saving to a database
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Saving Formspree URL:', formspreeUrl);
        toast({
            title: 'Settings Saved',
            description: 'Your contact form settings have been updated.',
        });
        setSaving(false);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    Form Settings
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    Configure where form submissions are sent.
                </p>
            </section>

            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Contact Form</CardTitle>
                    <CardDescription>
                        To receive email notifications from your contact form, create a free account at
                        <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline"> Formspree.io</a>,
                        create a new form, and paste the endpoint URL below. You can configure forwarding to multiple emails in your Formspree dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="formspree-url">Formspree Endpoint URL</Label>
                        <Input
                            id="formspree-url"
                            value={formspreeUrl}
                            onChange={(e) => setFormspreeUrl(e.target.value)}
                            placeholder="https://formspree.io/f/your_unique_id"
                        />
                    </div>
                    <Button onClick={handleSave} disabled={saving}>
                        {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Save Settings
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

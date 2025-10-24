
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { getFormEndpoint, saveFormEndpoint } from './actions';

export default function FormSettingsPage() {
    const { toast } = useToast();
    const [endpointUrl, setEndpointUrl] = useState('');
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchEndpoint() {
            const url = await getFormEndpoint();
            if (url) {
                setEndpointUrl(url);
            }
            setLoading(false);
        }
        fetchEndpoint();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        const result = await saveFormEndpoint(endpointUrl);
        if (result.success) {
            toast({
                title: 'Settings Saved',
                description: result.message,
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: result.message,
            });
        }
        setSaving(false);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    Form Settings
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    Configure where your website's form submissions are sent.
                </p>
            </section>

            <div className="max-w-2xl mx-auto space-y-8">
                <Alert>
                    <AlertTitle>How This Works</AlertTitle>
                    <AlertDescription>
                        To securely receive emails from your contact form, you need an endpoint URL. We recommend using a Google Apps Script for a free and robust solution that integrates with your Google account.
                        Find step-by-step instructions on the <Link href="/admin/deployment" className="font-bold text-primary hover:underline">Deployment Instructions</Link> page.
                    </AlertDescription>
                </Alert>

                <Card>
                    <CardHeader>
                        <CardTitle>Contact Form Endpoint</CardTitle>
                        <CardDescription>
                            Paste your Google Apps Script web app URL below. All submissions from the contact form will be sent to this endpoint.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {loading ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                        ) : (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="endpoint-url">Form Endpoint URL</Label>
                                    <Input
                                        id="endpoint-url"
                                        value={endpointUrl}
                                        onChange={(e) => setEndpointUrl(e.target.value)}
                                        placeholder="https://script.google.com/macros/s/..."
                                    />
                                </div>
                                <Button onClick={handleSave} disabled={saving || !endpointUrl}>
                                    {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                    Save Settings
                                </Button>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

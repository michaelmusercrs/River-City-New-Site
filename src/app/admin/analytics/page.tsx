
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AnalyticsPage() {
    const analyticsDashboardUrl = "https://analytics.google.com/";

    return (
        <div className="container mx-auto px-4 py-12">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    Website Analytics
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    Your website is configured to send data to Google Analytics.
                </p>
            </section>

            <Card className="max-w-2xl mx-auto text-center">
                <CardHeader>
                    <CardTitle>View Your Dashboard</CardTitle>
                    <CardDescription>
                        To see your website's traffic, user behavior, and other insights, please visit your Google Analytics dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild size="lg">
                        <Link href={analyticsDashboardUrl} target="_blank" rel="noopener noreferrer">
                            Go to Google Analytics
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

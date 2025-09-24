
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud } from "lucide-react";

export default function NominateGoatPage() {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // TODO: Implement actual form submission logic
        toast({
            title: "Nomination Submitted!",
            description: "Thank you for nominating a player for Goat of the Week.",
        });
        (event.target as HTMLFormElement).reset();
    };

    return (
        <div className="container mx-auto px-4 py-16">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    Nominate the Goat of the Week
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    Recognize a player who has shown outstanding performance, sportsmanship, or heart.
                </p>
            </section>

            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Nomination Form</CardTitle>
                    <CardDescription>Fill out the details below to submit your nomination.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="nomineeName">Nominee's Name</Label>
                            <Input id="nomineeName" name="nomineeName" placeholder="e.g., John Doe" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reason">Reason for Nomination</Label>
                            <Textarea
                                id="reason"
                                name="reason"
                                placeholder="Tell us why this player deserves to be the Goat of the Week. (e.g., scored the winning basket, showed great teamwork, had a positive attitude)."
                                className="min-h-[150px]"
                                required
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="evidence">Upload Evidence (Optional)</Label>
                            <div className="flex items-center justify-center w-full">
                                <label
                                    htmlFor="evidence-upload"
                                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/50"
                                >
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                                        <p className="mb-2 text-sm text-muted-foreground">
                                            <span className="font-semibold">Click to upload</span> a stat sheet, photo, or video
                                        </p>
                                        <p className="text-xs text-muted-foreground">PNG, JPG, MP4, or PDF</p>
                                    </div>
                                    <input id="evidence-upload" type="file" className="hidden" />
                                </label>
                            </div>
                             <p className="text-xs text-muted-foreground">Note: File upload is not yet functional. This is a placeholder.</p>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="nominatorName">Your Name (Optional)</Label>
                            <Input id="nominatorName" name="nominatorName" placeholder="Your name" />
                        </div>
                        <Button type="submit" className="w-full font-bold" size="lg">Submit Nomination</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}


'use client';

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useParams } from "next/navigation";
import { ThumbsUp } from "lucide-react";

// In a real application, you would fetch the nominee's data based on the `id` param.
// For now, we'll use placeholder data to build the UI.
const placeholderNominee = {
    name: "Alex Doe",
    id: "a7b3c9x",
};

export default function QuestionnairePage() {
    const { toast } = useToast();
    const params = useParams();
    const id = params.id as string;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // TODO: Implement actual submission logic using the unique `id`.
        toast({
            title: "Answers Submitted!",
            description: "Thank you for sharing your answers. They will be reviewed for the voting stage.",
        });
        (event.target as HTMLFormElement).reset();
    };

    return (
        <div className="container mx-auto px-4 py-16">
            <Card className="max-w-3xl mx-auto">
                <CardHeader className="text-center">
                    <div className="mx-auto w-fit bg-primary text-primary-foreground p-3 rounded-full mb-4">
                        <ThumbsUp className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-3xl md:text-4xl">Congratulations, {placeholderNominee.name}!</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground">
                        You've been nominated for Goat of the Week! Please answer the questions below to be featured in the vote.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-2">
                            <Label htmlFor="q1" className="text-lg font-semibold">Do you have a hidden talent, or what's your take on pineapples on pizza?</Label>
                            <Textarea
                                id="q1"
                                name="q1"
                                placeholder="Share a fun fact about yourself..."
                                className="min-h-[100px]"
                                required
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="q2" className="text-lg font-semibold">What makes a good teammate, and how do team sports affect character off the field?</Label>
                            <Textarea
                                id="q2"
                                name="q2"
                                placeholder="e.g., accountability, respect for authority, reliability..."
                                className="min-h-[150px]"
                                required
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="q3" className="text-lg font-semibold">What does integrity mean to you?</Label>
                            <Textarea
                                id="q3"
                                name="q3"
                                placeholder="Your personal definition of integrity..."
                                className="min-h-[150px]"
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full font-bold" size="lg">Submit My Answers</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

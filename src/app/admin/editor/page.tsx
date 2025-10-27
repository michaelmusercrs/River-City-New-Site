
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Wand2, User, Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

const placeholderResponse = `This is a demo of the AI Site Editor. In a real environment, I would now perform the following actions:

1.  **Analyze your request:** Understand that you want to change the primary button color.
2.  **Identify the correct file:** Locate \`src/app/globals.css\`.
3.  **Modify the CSS variables:** Change the \`--primary\` HSL value to a shade of orange.
4.  **Provide the changes:** Show you the file modification for your approval before applying it.

To make real changes to your site, please use the main chat window in the Firebase Studio IDE.`;


export default function AiEditorPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMessages([{ role: 'assistant', content: "Hello! I'm your AI site editor. How can I help you modify your website today? For example, you could ask me to 'change the primary button color to orange' or 'add a new section to the homepage'." }]);
    }, []);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        // Simulate a delay and a canned response
        setTimeout(() => {
            const assistantMessage: Message = { role: 'assistant', content: placeholderResponse };
            setMessages(prev => [...prev, assistantMessage]);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    AI Site Editor
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    Describe the changes you want, and the AI will suggest the code to make it happen.
                </p>
            </section>
            
             <Alert className="mb-8 max-w-3xl mx-auto">
              <Wand2 className="h-4 w-4" />
              <AlertTitle>This is a demonstration</AlertTitle>
              <AlertDescription>
                This interface shows how an AI site editor could work. To make **real changes** to your website code, please describe your request in the main Firebase Studio chat window.
              </AlertDescription>
            </Alert>

            <Card className="max-w-3xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Wand2 />
                        Conversation
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[400px] pr-4" ref={scrollAreaRef}>
                        <div className="space-y-6">
                            {messages.map((message, index) => (
                                <div key={index} className={cn(
                                    "flex items-start gap-4",
                                    message.role === 'user' ? 'justify-end' : 'justify-start'
                                )}>
                                    {message.role === 'assistant' && (
                                        <Avatar className="w-8 h-8 flex-shrink-0">
                                            <div className="w-full h-full flex items-center justify-center bg-primary rounded-full">
                                                <Wand2 className="h-5 w-5 text-primary-foreground" />
                                            </div>
                                        </Avatar>
                                    )}
                                    <div className={cn(
                                        "rounded-lg px-4 py-3 max-w-lg text-sm whitespace-pre-wrap",
                                        message.role === 'user'
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                    )}>
                                        {message.content}
                                    </div>
                                    {message.role === 'user' && (
                                        <Avatar className="w-8 h-8 flex-shrink-0">
                                            <div className="w-full h-full flex items-center justify-center bg-muted rounded-full">
                                                <User className="h-5 w-5 text-muted-foreground" />
                                            </div>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                             {loading && (
                                <div className="flex items-start gap-3 justify-start">
                                     <Avatar className="w-8 h-8 flex-shrink-0">
                                        <div className="w-full h-full flex items-center justify-center bg-primary rounded-full">
                                            <Wand2 className="h-5 w-5 text-primary-foreground" />
                                        </div>
                                    </Avatar>
                                     <div className="rounded-lg px-4 py-2 bg-muted flex items-center">
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                     </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </CardContent>
                <CardFooter>
                    <div className="flex w-full gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Describe a change you want to make..."
                            disabled={loading}
                        />
                        <Button onClick={handleSend} disabled={loading} aria-label="Send Message">
                            <Send className="h-5 w-5"/>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}

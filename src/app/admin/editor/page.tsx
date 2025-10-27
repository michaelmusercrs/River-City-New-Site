
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Wand2, User, Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { siteEditorChat, SiteEditorChatInput } from '@/ai/flows/site-editor-flow';


type Message = {
    role: 'user' | 'model';
    content: string;
};

export default function AiEditorPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMessages([{ role: 'model', content: "Hello! I'm your AI site editor. How can I help you modify your website today? For example, you could ask me to 'change the primary button color to orange' or 'add a new section to the homepage'." }]);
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
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const chatInput: SiteEditorChatInput = {
                history: messages.map(m => ({ role: m.role, content: m.content })),
                message: input,
            };
            const response = await siteEditorChat(chatInput);
            const modelMessage: Message = { role: 'model', content: response };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("AI Editor error:", error);
            const errorMessage: Message = { role: 'model', content: "I'm sorry, something went wrong. Please try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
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
                This interface shows how an AI site editor could work. To make **real changes** to your website code, please describe your request in the main Firebase Studio chat window. The AI here can have a conversation but cannot yet perform actions.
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
                                    {message.role === 'model' && (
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

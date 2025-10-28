
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { PawPrint, X, Send, Dog, User, Loader2 } from 'lucide-react';
import { chat, ChatInput } from '@/ai/flows/chatbot-flow';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';

type Message = {
    role: 'user' | 'model';
    content: string;
};

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [isHiding, setIsHiding] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            setIsHiding(false);
            setMessages([{ role: 'model', content: "Hi, I'm River! The official mascot of River City Roofing. How can I help you today? Woof!" }]);
        }
    }, [isOpen]);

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

        try {
            const chatInput: ChatInput = {
                history: messages,
                message: input,
            };
            const response = await chat(chatInput);
            const modelMessage: Message = { role: 'model', content: response };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: Message = { role: 'model', content: "I'm sorry, something went wrong. Please try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };
    
    const handleClose = () => {
        setIsHiding(true);
        setTimeout(() => {
            setIsOpen(false);
        }, 300); // Match animation duration
    }

    return (
        <>
            <style jsx>{`
                .dog-avatar {
                    transition: transform 0.3s ease-out;
                }
                .dog-avatar.hiding {
                    transform: translateY(60px);
                }
            `}</style>
            <div className={cn("fixed bottom-24 right-6 z-50 transition-transform duration-300 ease-in-out", isOpen ? 'translate-x-[500px]' : 'translate-x-0')}>
                <Button
                    size="icon"
                    className="rounded-full w-16 h-16 shadow-lg"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open Chat"
                >
                    <PawPrint className="h-8 w-8" />
                </Button>
            </div>

            <Card className={cn(
                "fixed bottom-6 right-6 z-50 w-full max-w-sm transition-all duration-300 ease-in-out",
                isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none',
                isHiding ? 'opacity-0 translate-y-10' : ''
            )}>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className={cn("dog-avatar", isHiding && "hiding")}>
                            <AvatarFor role="model" />
                        </div>
                        <div>
                            <CardTitle>River</CardTitle>
                            <CardDescription>The friendly company mascot</CardDescription>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleClose} aria-label="Close Chat">
                        <X className="h-5 w-5" />
                    </Button>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-80 pr-4" ref={scrollAreaRef}>
                        <div className="space-y-4">
                            {messages.map((message, index) => (
                                <div key={index} className={cn(
                                    "flex items-start gap-3",
                                    message.role === 'user' ? 'justify-end' : 'justify-start'
                                )}>
                                    {message.role === 'model' && <AvatarFor role="model" />}
                                    <div className={cn(
                                        "rounded-lg px-4 py-2 max-w-xs text-sm",
                                        message.role === 'user'
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                    )}>
                                        {message.content}
                                    </div>
                                    {message.role === 'user' && <AvatarFor role="user" />}
                                </div>
                            ))}
                            {loading && (
                                <div className="flex items-start gap-3 justify-start">
                                     <AvatarFor role="model" />
                                     <div className="rounded-lg px-4 py-2 bg-muted">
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
                            placeholder="Ask River a question..."
                            disabled={loading}
                        />
                        <Button onClick={handleSend} disabled={loading} aria-label="Send Message">
                            <Send className="h-5 w-5"/>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </>
    );
}


const AvatarFor = ({ role }: { role: 'user' | 'model' }) => {
    if (role === 'model') {
        return (
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Dog className="h-5 w-5 text-primary-foreground" />
            </div>
        )
    }
    return (
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
            <User className="h-5 w-5 text-muted-foreground" />
        </div>
    )
}

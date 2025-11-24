'use client';

import { useChat } from '@ai-sdk/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, User } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DefaultChatTransport } from 'ai';

export function ChatInterface() {
    const { messages, sendMessage, status } = useChat({
        transport: new DefaultChatTransport({
            api: '/api/chat',
        }),
    }) as any;

    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);
    const isLoading = status === 'streaming' || status === 'submitted';

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const userMessage = input.trim();
        if (!userMessage) return;

        setInput('');
        await sendMessage({ text: userMessage });
    };

    const renderText = useMemo(
        () => (msg: any) => {
            if (Array.isArray(msg?.parts)) {
                return msg.parts
                    .filter((part: any) => part.type === 'text' && part.text)
                    .map((part: any) => part.text)
                    .join('');
            }
            return msg?.content ?? '';
        },
        [],
    );

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);

    return (
        <div className="flex flex-col h-full bg-background">
            <ScrollArea className="flex-1 p-6">
                <div className="space-y-6 max-w-5xl mx-auto pb-6">
                    {messages.length === 0 && (
                        <div className="text-center text-muted-foreground mt-10">
                            <Bot className="h-12 w-12 mx-auto mb-4 opacity-20" />
                            <p className="font-medium text-foreground">Hi there!</p>
                            <p className="text-sm">Start chatting to see responses here.</p>
                        </div>
                    )}

                    {messages.map((msg: any) => (
                        <div
                            key={msg.id}
                            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.role === 'assistant' && (
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Bot className="h-5 w-5 text-primary" />
                                </div>
                            )}

                            <div className={`flex flex-col gap-2 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div
                                    className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${msg.role === 'user'
                                        ? 'bg-primary text-primary-foreground rounded-tr-sm'
                                        : 'bg-card border text-foreground rounded-tl-sm'
                                        }`}
                                >
                                    {renderText(msg)}
                                </div>
                            </div>

                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                                    <User className="h-5 w-5 text-primary-foreground" />
                                </div>
                            )}
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex gap-3 justify-start">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Bot className="h-5 w-5 text-primary" />
                            </div>
                            <div className="bg-card border text-foreground rounded-tl-sm rounded-2xl px-4 py-3 text-sm shadow-sm">
                                <span className="animate-pulse">...</span>
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>
            </ScrollArea>

            <div className="p-4 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <form
                    onSubmit={handleFormSubmit}
                    className="max-w-5xl mx-auto flex gap-2"
                >
                    <Input
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1"
                        disabled={isLoading}
                    />
                    <Button type="submit" size="icon" disabled={isLoading}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </div>
        </div>
    );
}

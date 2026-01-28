'use client';

import { useState, useRef, useEffect, FormEvent } from 'react';
import { askTutor, type ChatMessage } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { subjects } from '@/lib/data';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function Chatbot() {
  const [subject, setSubject] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAreaViewportRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollAreaViewportRef.current) {
        scrollAreaViewportRef.current.scrollTo({ top: scrollAreaViewportRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const question = inputRef.current?.value;

    if (!question?.trim()) return;

    const currentMessages: ChatMessage[] = [...messages, { role: 'user', message: question }];
    setMessages(currentMessages);
    setIsLoading(true);
    
    if(inputRef.current) {
        inputRef.current.value = '';
    }
    
    try {
      const historyForApi = messages.map(m => ({ role: m.role, message: m.message }));
      const response = await askTutor({
        subject,
        history: historyForApi,
        question,
      });

      const aiMessage: ChatMessage = { role: 'model', message: response.text || "", imageUrl: response.imageUrl };
      setMessages([...currentMessages, aiMessage]);

    } catch (error) {
       toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!subject) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Choose a subject</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="subject">What would you like to learn about today?</Label>
            <Select onValueChange={setSubject} required>
              <SelectTrigger id="subject" className="w-full">
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((s) => (
                  <SelectItem key={s.name} value={s.name}>
                    <div className="flex items-center gap-2">
                      <s.icon className="h-4 w-4" />
                      {s.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col h-[70vh]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-2xl">Chat with your {subject} Tutor</CardTitle>
        <Button variant="ghost" onClick={() => {
            setSubject('');
            setMessages([]);
        }}>Change Subject</Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full" viewportRef={scrollAreaViewportRef}>
          <div className="space-y-4 pr-4">
          {messages.map((chat, index) => (
            <div key={index} className={cn("flex items-start gap-4", chat.role === 'user' ? 'justify-end' : '')}>
                {chat.role === 'model' && (
                    <Avatar className="h-8 w-8 bg-secondary">
                        <AvatarFallback><Bot className="h-5 w-5 text-secondary-foreground"/></AvatarFallback>
                    </Avatar>
                )}
                <div className={cn("rounded-lg px-4 py-2 max-w-[80%]", chat.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                    {chat.message && <p className="text-sm whitespace-pre-wrap">{chat.message}</p>}
                    {chat.imageUrl && (
                        <div className="mt-2">
                            <img src={chat.imageUrl} alt="Generated content" className="rounded-lg max-w-full h-auto" />
                        </div>
                    )}
                </div>
                 {chat.role === 'user' && (
                    <Avatar className="h-8 w-8">
                        <AvatarFallback><User className="h-5 w-5"/></AvatarFallback>
                    </Avatar>
                )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-4">
                <Avatar className="h-8 w-8 bg-secondary">
                    <AvatarFallback><Bot className="h-5 w-5 text-secondary-foreground"/></AvatarFallback>
                </Avatar>
                <div className="rounded-lg px-4 py-2 bg-muted flex items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
            </div>
          )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="pt-6">
        <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
          <Input name="question" ref={inputRef} placeholder="Ask a question..." autoComplete='off' required/>
          <Button type="submit" size="icon" disabled={isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}

'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getTutorMatch, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { subjects } from '@/lib/data';
import { Bot, Loader2, Sparkles, UserCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Find My Tutor
    </Button>
  );
}

export function TutorMatchForm() {
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(getTutorMatch, initialState);
  const { toast } = useToast();
  
  useEffect(() => {
    if (state.message && state.isError) {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);


  return (
    <div>
      <Card className="w-full">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline">Your Information</CardTitle>
            <CardDescription>
              The more details you provide, the better we can match you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="subject">What subject do you need help with?</Label>
              <Select name="subject" required>
                <SelectTrigger id="subject" className="w-full">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.name} value={subject.name}>
                      <div className="flex items-center gap-2">
                        <subject.icon className="h-4 w-4" />
                        {subject.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="learningStyle">
                How do you learn best? (e.g., visual, hands-on, through examples)
              </Label>
              <Textarea
                id="learningStyle"
                name="learningStyle"
                placeholder="I'm a visual learner and like seeing diagrams..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="personality">
                Describe your personality. (e.g., quiet, outgoing, need encouragement)
              </Label>
              <Textarea
                id="personality"
                name="personality"
                placeholder="I'm a bit shy at first but open up with friendly people..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="academicNeeds">
                What are your specific academic needs? (e.g., exam prep, homework help, understanding concepts)
              </Label>
              <Textarea
                id="academicNeeds"
                name="academicNeeds"
                placeholder="I need help preparing for my final exams and understanding core concepts."
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.tutorName && (
        <Card className="mt-8 bg-secondary border-primary/50">
           <CardHeader className="flex-row items-start gap-4 space-y-0">
             <div className="flex-shrink-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Bot className="h-6 w-6" />
              </div>
            </div>
            <div>
              <CardTitle className="font-headline text-2xl">AI Recommendation</CardTitle>
              <CardDescription>{state.message}</CardDescription>
            </div>
           </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                    <UserCircle className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{state.tutorName}</h3>
                  <p className="text-muted-foreground">{state.tutorProfile}</p>
                </div>
              </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

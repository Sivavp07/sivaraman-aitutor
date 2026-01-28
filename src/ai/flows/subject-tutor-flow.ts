'use server';
/**
 * @fileOverview An AI-powered subject tutor flow.
 *
 * - subjectTutor - A function that provides tutoring on a specific subject.
 * - SubjectTutorInput - The input type for the subjectTutor function.
 * - SubjectTutorOutput - The return type for the subjectTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatMessageSchema = z.object({
    role: z.enum(['user', 'model']),
    message: z.string(),
});

export const SubjectTutorInputSchema = z.object({
  subject: z.string().describe('The subject for the tutoring session.'),
  history: z.array(ChatMessageSchema).describe('The chat history.'),
  question: z.string().describe('The user\'s question.'),
});
export type SubjectTutorInput = z.infer<typeof SubjectTutorInputSchema>;

export const SubjectTutorOutputSchema = z.string().describe("The AI's response.");
export type SubjectTutorOutput = z.infer<typeof SubjectTutorOutputSchema>;

export async function subjectTutor(
  input: SubjectTutorInput
): Promise<SubjectTutorOutput> {
  return subjectTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'subjectTutorPrompt',
  input: {schema: SubjectTutorInputSchema},
  output: {format: 'text'},
  prompt: `You are an expert tutor in {{{subject}}}. Your role is to help the user understand concepts and answer their questions about this subject.

You must only answer questions related to {{{subject}}}. If the user asks about a different topic, you must politely decline and remind them that you can only help with {{{subject}}}.

Here is the conversation history:
{{#each history}}
{{#if (eq this.role 'user')}}
User: {{{this.message}}}
{{else}}
AI: {{{this.message}}}
{{/if}}
{{/each}}

User's new question: {{{question}}}

Your response should be helpful, encouraging, and focused on the subject of {{{subject}}}.`,
});

const subjectTutorFlow = ai.defineFlow(
  {
    name: 'subjectTutorFlow',
    inputSchema: SubjectTutorInputSchema,
    outputSchema: SubjectTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

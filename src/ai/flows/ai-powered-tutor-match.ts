'use server';
/**
 * @fileOverview An AI-powered tutor matching flow.
 *
 * - aiPoweredTutorMatch - A function that matches students with tutors based on their learning style, personality, and academic needs.
 * - AIPoweredTutorMatchInput - The input type for the aiPoweredTutorMatch function.
 * - AIPoweredTutorMatchOutput - The return type for the aiPoweredTutorMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredTutorMatchInputSchema = z.object({
  learningStyle: z
    .string()
    .describe('The preferred learning style of the student.'),
  personality: z.string().describe('The personality of the student.'),
  academicNeeds: z.string().describe('The specific academic needs of the student.'),
  subject: z.string().describe('The subject the student needs tutoring in.'),
});
export type AIPoweredTutorMatchInput = z.infer<typeof AIPoweredTutorMatchInputSchema>;

const AIPoweredTutorMatchOutputSchema = z.object({
  tutorName: z.string().describe('The name of the matched tutor.'),
  tutorProfile: z.string().describe('A description of the tutor and why they are a good match.'),
});
export type AIPoweredTutorMatchOutput = z.infer<typeof AIPoweredTutorMatchOutputSchema>;

export async function aiPoweredTutorMatch(
  input: AIPoweredTutorMatchInput
): Promise<AIPoweredTutorMatchOutput> {
  return aiPoweredTutorMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredTutorMatchPrompt',
  input: {schema: AIPoweredTutorMatchInputSchema},
  output: {schema: AIPoweredTutorMatchOutputSchema},
  prompt: `You are an AI tutor matching expert. Your goal is to match students with the best tutor for their needs.

Given the following student information, please recommend a tutor and explain why they are a good match.

Learning Style: {{{learningStyle}}}
Personality: {{{personality}}}
Academic Needs: {{{academicNeeds}}}
Subject: {{{subject}}}

Consider the subject when recommending a tutor.

Output the tutor name and a short description of why they are a good match for the student.`,
});

const aiPoweredTutorMatchFlow = ai.defineFlow(
  {
    name: 'aiPoweredTutorMatchFlow',
    inputSchema: AIPoweredTutorMatchInputSchema,
    outputSchema: AIPoweredTutorMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

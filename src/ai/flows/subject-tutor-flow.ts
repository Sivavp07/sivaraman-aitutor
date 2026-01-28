'use server';
/**
 * @fileOverview An AI-powered subject tutor flow.
 *
 * - subjectTutor - A function that provides tutoring on a specific subject.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatMessageSchema = z.object({
    role: z.enum(['user', 'model']),
    message: z.string(),
});

const SubjectTutorInputSchema = z.object({
  subject: z.string().describe('The subject for the tutoring session.'),
  history: z.array(ChatMessageSchema).describe('The chat history.'),
  question: z.string().describe('The user\'s question.'),
});
type SubjectTutorInput = z.infer<typeof SubjectTutorInputSchema>;

const SubjectTutorOutputSchema = z.object({
  text: z.string().optional().describe('The textual response from the AI tutor.'),
  imageUrl: z.string().optional().describe('The data URI of a generated image, if one was requested.'),
});
type SubjectTutorOutput = z.infer<typeof SubjectTutorOutputSchema>;

export async function subjectTutor(
  input: SubjectTutorInput
): Promise<SubjectTutorOutput> {
  return subjectTutorFlow(input);
}

const createImage = ai.defineTool(
  {
    name: 'createImage',
    description: 'Creates an image from a text description. Use this when the user asks for a visual representation, drawing, or image.',
    inputSchema: z.string().describe('A detailed description of the image to create.'),
    outputSchema: z.string().optional().describe('A data URI of the generated image. Returns nothing if generation fails.'),
  },
  async (prompt) => {
    try {
      if (!prompt) {
        console.log("createImage tool called with an empty prompt.");
        return;
      }
      const { media } = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt,
      });
      return media?.url;
    } catch (e) {
      console.error("Image generation failed:", e);
      // Return undefined to signal failure to the model.
      return;
    }
  }
);

const prompt = ai.definePrompt({
  name: 'subjectTutorPrompt',
  input: {schema: SubjectTutorInputSchema},
  output: {schema: SubjectTutorOutputSchema},
  tools: [createImage],
  prompt: `You are an expert tutor in {{{subject}}}. Your role is to help the user understand concepts and answer their questions about this subject.

You can also generate images if the user asks for a visual aid, a diagram, or a drawing. To do this, use the 'createImage' tool.

You must only answer questions related to {{{subject}}}. If the user asks about a different topic, you must politely decline and remind them that you can only help with {{{subject}}}.

Here is the conversation history:
{{#each history}}
{{this.role}}: {{{this.message}}}
{{/each}}

User's new question: {{{question}}}

Your response should be helpful, encouraging, and focused on the subject of {{{subject}}}.
If you use the 'createImage' tool and it returns a data URI, put the resulting data URI in the 'imageUrl' field of your response. You can also provide accompanying text in the 'text' field.
If the tool fails to generate an image, you should inform the user that you were unable to create the image and continue with a text-only response.
If you are only providing text, just use the 'text' field.`,
});

const subjectTutorFlow = ai.defineFlow(
  {
    name: 'subjectTutorFlow',
    inputSchema: SubjectTutorInputSchema,
    outputSchema: SubjectTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return {
        text: "I'm sorry, I seem to be having trouble processing that. Please try rephrasing your question.",
      };
    }
    return output;
  }
);

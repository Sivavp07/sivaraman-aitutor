"use server";

import { subjectTutor } from "@/ai/flows/subject-tutor-flow";

export interface ChatMessage {
  role: 'user' | 'model';
  message: string;
}

export async function askTutor(
  input: {
    subject: string;
    history: ChatMessage[];
    question: string;
  }
): Promise<string> {
    // The input will be validated by the Genkit flow.
    const response = await subjectTutor(input);
    return response;
}

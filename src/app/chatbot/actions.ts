"use server";

import { subjectTutor } from "@/ai/flows/subject-tutor-flow";

export interface ChatMessage {
  role: 'user' | 'model';
  message: string;
  imageUrl?: string;
}

export interface SubjectTutorOutput {
  text?: string;
  imageUrl?: string;
}

export async function askTutor(
  input: {
    subject: string;
    history: { role: 'user' | 'model', message: string }[];
    question: string;
  }
): Promise<SubjectTutorOutput> {
    // The input will be validated by the Genkit flow.
    const response = await subjectTutor(input);
    return response;
}

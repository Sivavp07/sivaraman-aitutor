"use server";

import { subjectTutor, SubjectTutorInputSchema, type SubjectTutorInput } from "@/ai/flows/subject-tutor-flow";

export interface ChatMessage {
  role: 'user' | 'model';
  message: string;
}

export async function askTutor(
  input: SubjectTutorInput
): Promise<string> {
    const validatedInput = SubjectTutorInputSchema.safeParse(input);

    if (!validatedInput.success) {
        throw new Error("Invalid input");
    }

    const response = await subjectTutor(validatedInput.data);
    return response;
}

"use server";

import { aiPoweredTutorMatch } from "@/ai/flows/ai-powered-tutor-match";
import { z } from "zod";

const FormSchema = z.object({
  learningStyle: z.string().min(1, 'Please describe your learning style.'),
  personality: z.string().min(1, 'Please describe your personality.'),
  academicNeeds: z.string().min(1, 'Please describe your academic needs.'),
  subject: z.string().min(1, 'Please select a subject.'),
});

export type FormState = {
  message: string;
  tutorName?: string;
  tutorProfile?: string;
  isError?: boolean;
};

export async function getTutorMatch(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  try {
    const validatedFields = FormSchema.safeParse({
      learningStyle: formData.get('learningStyle'),
      personality: formData.get('personality'),
      academicNeeds: formData.get('academicNeeds'),
      subject: formData.get('subject'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Please fill out all fields.',
        isError: true,
      };
    }
    
    const result = await aiPoweredTutorMatch(validatedFields.data);

    if (!result.tutorName || !result.tutorProfile) {
      return { message: "Sorry, we couldn't find a match right now. Please try again.", isError: true };
    }

    return {
      message: 'We found a match for you!',
      tutorName: result.tutorName,
      tutorProfile: result.tutorProfile,
      isError: false,
    };
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred. Please try again.', isError: true };
  }
}

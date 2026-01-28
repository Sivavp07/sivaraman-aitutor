import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { LucideIcon } from "lucide-react";
import { Calculator, Dna, FlaskConical, Globe, Languages, Palette } from "lucide-react";

const getImageUrl = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return image ? image.imageUrl : 'https://picsum.photos/seed/placeholder/300/300';
};
const getImageHint = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return image ? image.imageHint : 'placeholder';
}

export const subjects: { name: string; icon: LucideIcon }[] = [
  { name: "Mathematics", icon: Calculator },
  { name: "Science", icon: Dna },
  { name: "Chemistry", icon: FlaskConical },
  { name: "History", icon: Globe },
  { name: "Languages", icon: Languages },
  { name: "Art", icon: Palette },
];

export interface Review {
  id: number;
  studentName: string;
  studentImage: { url: string; hint: string };
  rating: number;
  comment: string;
  date: string;
}

export interface Tutor {
  id: number;
  name: string;
  image: { url: string; hint: string };
  profileImage: { url: string; hint: string };
  subjects: string[];
  rating: number;
  reviewsCount: number;
  hourlyRate: number;
  availability: string[];
  qualifications: string[];
  experience: string;
  reviews: Review[];
  intro: string;
}

export const tutors: Tutor[] = [
  {
    id: 1,
    name: "Dr. Eleanor Vance",
    image: { url: getImageUrl('tutor-1'), hint: getImageHint('tutor-1') },
    profileImage: { url: getImageUrl('tutor-profile-1'), hint: getImageHint('tutor-profile-1') },
    subjects: ["Science", "Mathematics"],
    rating: 4.9,
    reviewsCount: 120,
    hourlyRate: 75,
    availability: ["Weekdays", "Evenings"],
    qualifications: ["PhD in Physics", "M.Ed"],
    experience: "10+ years of tutoring experience, specializing in advanced high school and early college physics.",
    intro: "I believe in making complex scientific concepts accessible and exciting. My goal is to build strong foundational knowledge and critical thinking skills.",
    reviews: [
      { id: 1, studentName: "Alex", studentImage: { url: getImageUrl('student-1'), hint: getImageHint('student-1') }, rating: 5, comment: "Dr. Vance is amazing! Physics finally makes sense.", date: "2023-05-10" },
      { id: 2, studentName: "Brianna", studentImage: { url: getImageUrl('student-2'), hint: getImageHint('student-2') }, rating: 5, comment: "Her methods are so effective. My grades have improved significantly.", date: "2023-04-22" },
    ],
  },
  {
    id: 2,
    name: "Benjamin Carter",
    image: { url: getImageUrl('tutor-2'), hint: getImageHint('tutor-2') },
    profileImage: { url: getImageUrl('tutor-profile-2'), hint: getImageHint('tutor-profile-2') },
    subjects: ["History", "Languages"],
    rating: 4.8,
    reviewsCount: 85,
    hourlyRate: 60,
    availability: ["Weekends", "Afternoons"],
    qualifications: ["MA in World History", "TESOL Certified"],
    experience: "7 years teaching history and English as a second language. Passionate about storytelling and cultural context.",
    intro: "Let's bring history to life! I use engaging narratives and primary sources to make learning about the past an adventure.",
    reviews: [
      { id: 3, studentName: "Carlos", studentImage: { url: getImageUrl('student-3'), hint: getImageHint('student-3') }, rating: 5, comment: "Benjamin makes history so interesting. I actually look forward to our sessions.", date: "2023-06-01" },
    ],
  },
  {
    id: 3,
    name: "Chloe Davis",
    image: { url: getImageUrl('tutor-3'), hint: getImageHint('tutor-3') },
    profileImage: { url: getImageUrl('tutor-profile-3'), hint: getImageHint('tutor-profile-3') },
    subjects: ["Art", "Chemistry"],
    rating: 4.9,
    reviewsCount: 95,
    hourlyRate: 65,
    availability: ["Weekdays", "Mornings"],
    qualifications: ["MFA in Studio Art", "BSc in Chemistry"],
    experience: "A unique blend of art and science, with 5 years of experience tutoring both subjects.",
    intro: "I love exploring the intersection of creativity and logic. Whether it's the chemistry of pigments or the art of the periodic table, I'm here to help.",
    reviews: [
      { id: 4, studentName: "Diana", studentImage: { url: getImageUrl('student-1'), hint: getImageHint('student-1') }, rating: 5, comment: "Chloe is a fantastic tutor who makes learning fun and engaging.", date: "2023-05-15" },
    ],
  },
  {
    id: 4,
    name: "Marcus Holloway",
    image: { url: getImageUrl('tutor-4'), hint: getImageHint('tutor-4') },
    profileImage: { url: getImageUrl('tutor-profile-4'), hint: getImageHint('tutor-profile-4') },
    subjects: ["Mathematics", "Chemistry"],
    rating: 4.7,
    reviewsCount: 70,
    hourlyRate: 70,
    availability: ["Evenings", "Weekends"],
    qualifications: ["MSc in Applied Mathematics", "Certified Teacher"],
    experience: "8 years as a high school math teacher. Expert in test prep (SAT, ACT).",
    intro: "I specialize in breaking down complex math problems into manageable steps. My focus is on building confidence and problem-solving skills.",
    reviews: [
      { id: 5, studentName: "Ethan", studentImage: { url: getImageUrl('student-2'), hint: getImageHint('student-2') }, rating: 4.5, comment: "Great at explaining tough concepts. My SAT math score went up 100 points.", date: "2023-03-20" },
    ],
  },
  {
    id: 5,
    name: "Sophia Rodriguez",
    image: { url: getImageUrl('tutor-5'), hint: getImageHint('tutor-5') },
    profileImage: { url: getImageUrl('tutor-profile-5'), hint: getImageHint('tutor-profile-5') },
    subjects: ["Languages"],
    rating: 5.0,
    reviewsCount: 150,
    hourlyRate: 55,
    availability: ["Weekdays", "Afternoons"],
    qualifications: ["BA in Spanish and French", "Native Spanish Speaker"],
    experience: "12 years of language immersion tutoring. I create a fun, conversational environment for learning.",
    intro: "¡Hola! Bonjour! Let's learn a new language together. I focus on practical conversation skills so you can start speaking from day one.",
    reviews: [
      { id: 6, studentName: "Fiona", studentImage: { url: getImageUrl('student-3'), hint: getImageHint('student-3') }, rating: 5, comment: "Sophia is the best! I feel so much more confident speaking Spanish now.", date: "2023-06-11" },
    ],
  },
    {
    id: 6,
    name: "Dr. Ken Jeong",
    image: { url: getImageUrl('tutor-6'), hint: getImageHint('tutor-6') },
    profileImage: { url: getImageUrl('tutor-profile-6'), hint: getImageHint('tutor-profile-6') },
    subjects: ["Science", "Chemistry"],
    rating: 4.8,
    reviewsCount: 98,
    hourlyRate: 80,
    availability: ["Evenings"],
    qualifications: ["MD", "PhD in Biochemistry"],
    experience: "Former university professor with a knack for making difficult science topics understandable and entertaining.",
    intro: "Science doesn't have to be boring! I use humor and real-world examples to help you master even the toughest subjects.",
    reviews: [
      { id: 7, studentName: "Gabe", studentImage: { url: getImageUrl('student-1'), hint: getImageHint('student-1') }, rating: 5, comment: "Hilarious and brilliant. I never thought I'd enjoy biochemistry.", date: "2023-05-25" },
    ],
  },
];

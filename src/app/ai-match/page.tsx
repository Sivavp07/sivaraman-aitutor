import { TutorMatchForm } from './tutor-match-form';

export default function AiMatchPage() {
  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 md:px-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter font-headline">
          Let AI Find Your Perfect Tutor
        </h1>
        <p className="text-lg text-muted-foreground">
          Answer a few questions and our AI will match you with a tutor who fits
          your learning style, personality, and academic needs.
        </p>
      </div>
      <div className="mt-12">
        <TutorMatchForm />
      </div>
    </div>
  );
}

import { SignUpForm } from "./signup-form";

export default function SignUpPage() {
  return (
    <div className="container mx-auto flex items-center justify-center py-12 px-4 md:px-6">
      <div className="mx-auto w-full max-w-md">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tighter font-headline">
            Create an Account
          </h1>
          <p className="text-muted-foreground">
            Join TutorLink to find your perfect tutor.
          </p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}

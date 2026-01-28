import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div className="container mx-auto flex items-center justify-center py-12 px-4 md:px-6">
      <div className="mx-auto w-full max-w-sm">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tighter font-headline">
            Welcome Back
          </h1>
          <p className="text-muted-foreground">
            Enter your credentials to access your account.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}

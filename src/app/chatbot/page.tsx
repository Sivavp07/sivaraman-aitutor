import { Chatbot } from './chatbot';

export default function ChatbotPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 md:px-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter font-headline">
          AI Subject Tutor
        </h1>
        <p className="text-lg text-muted-foreground">
          Choose a subject and start learning with your AI tutor.
        </p>
      </div>
      <div className="mt-8">
        <Chatbot />
      </div>
    </div>
  );
}

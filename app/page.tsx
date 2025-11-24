import { ChatInterface } from '@/components/chat-interface';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full bg-background text-foreground">
      <section className="flex-1 flex flex-col">
        <div className="w-full border-b py-6 px-6 md:px-10">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl font-semibold tracking-tight">Chatbot</h1>
            <p className="text-sm text-muted-foreground mt-1">Ask anything and get a quick response.</p>
          </div>
        </div>
        <div className="flex-1 min-h-0">
          <ChatInterface />
        </div>
      </section>
    </main>
  );
}

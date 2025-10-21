import Header from '@/components/layout/header';
import ChatInterface from '@/components/chatbot/chat-interface';

export default function ChatbotPage() {
  return (
    <div className="flex flex-col h-full">
      <Header>
        <h1 className="text-xl font-semibold md:text-2xl font-headline">
          AI Chatbot
        </h1>
      </Header>
      <main className="flex-1 overflow-auto">
        <ChatInterface />
      </main>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { Sidebar } from "./components/sideBar";
import { ChatHeader } from "./components/chatHeader";
import { ChatInput } from "./components/chatInput";
import { ChatMessage } from "./components/chatMessage";
import { QuickActions } from "./components/quickActions";
import { TypingIndicator } from "./components/typingIndicator";
import { useChatStore } from "./store/chatStore";

const App = () => {
  const { messages, isLoading } = useChatStore();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <main className="h-screen bg-primary flex text-white">
      <Sidebar />

      <section className="flex-1 flex flex-col min-w-0">
        <ChatHeader />

        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-5">
          <QuickActions />

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {isLoading && <TypingIndicator />}

          <div ref={bottomRef} />
        </div>

        <ChatInput />
      </section>
    </main>
  );
};

export default App;
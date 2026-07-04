import { useState } from "react";
import type { FormEvent } from "react";
import { Send } from "lucide-react";
import { useChatStore } from "../store/chatStore";

export const ChatInput = () => {
  const [message, setMessage] = useState("");
  const { sendMessage, isLoading } = useChatStore();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = message.trim();

    if (!trimmed) return;

    setMessage("");
    await sendMessage(trimmed);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 bg-primary border-t border-slate-700 p-4"
      aria-label="Chat message form"
    >
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={isLoading}
        aria-label="Type your message"
        placeholder="Ask about phones, prices, stock..."
        className="flex-1 bg-secondary text-white placeholder:text-slate-500 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent disabled:opacity-60"
      />

      <button
        type="submit"
        disabled={isLoading}
        aria-label="Send message"
        className="bg-accent hover:bg-blue-600 transition text-white p-3 rounded-xl disabled:opacity-60"
      >
        <Send size={20} />
      </button>
    </form>
  );
};
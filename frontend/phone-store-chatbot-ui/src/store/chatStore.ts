import { create } from "zustand";
import type { Message } from "../types";
import { sendChatMessage } from "../api/chatApi";

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
  newChat: () => void;
}

const welcomeMessage: Message = {
  id: crypto.randomUUID(),
  role: "assistant",
  content:
    "Hello! Welcome to Phone Store Assistant. Ask me about phone prices, availability, warranty, or recommendations.",
  timestamp: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
};

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [welcomeMessage],
  isLoading: false,

  sendMessage: async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    set({
      messages: [...get().messages, userMessage],
      isLoading: true,
    });

    try {
      const data = await sendChatMessage(content);

      const botMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply,
        products: data.products,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      set({
        messages: [...get().messages, botMessage],
        isLoading: false,
      });
    } catch {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Sorry, I could not connect to the chatbot server. Please check your backend.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      set({
        messages: [...get().messages, errorMessage],
        isLoading: false,
      });
    }
  },

  clearChat: () => set({ messages: [welcomeMessage] }),

  newChat: () => set({ messages: [welcomeMessage] }),
}));
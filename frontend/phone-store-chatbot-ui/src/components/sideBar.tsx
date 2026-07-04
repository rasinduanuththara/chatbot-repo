import { Bot, Plus, Trash2, MessageCircle } from "lucide-react";
import { useChatStore } from "../store/chatStore";

export const Sidebar = () => {
  const { newChat, clearChat } = useChatStore();

  return (
    <aside className="hidden md:flex w-72 bg-primary border-r border-slate-700 flex-col p-5">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-accent p-3 rounded-2xl">
          <Bot className="text-white" size={26} />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg">PhoneBot</h1>
          <p className="text-slate-400 text-sm">Smart Store Assistant</p>
        </div>
      </div>

      <button
        onClick={newChat}
        className="flex items-center gap-2 bg-accent hover:bg-blue-600 transition text-white px-4 py-3 rounded-xl mb-4"
      >
        <Plus size={18} />
        New Chat
      </button>

      <div className="flex-1 mt-4">
        <p className="text-slate-400 text-sm mb-3">Chat History</p>

        <div className="bg-secondary rounded-xl p-3 flex items-center gap-2 text-slate-300">
          <MessageCircle size={18} />
          Phone Store Chat
        </div>
      </div>

      <button
        onClick={clearChat}
        className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
      >
        <Trash2 size={18} />
        Clear Chat
      </button>
    </aside>
  );
};
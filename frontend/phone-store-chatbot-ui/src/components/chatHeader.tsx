import { Moon, Smartphone } from "lucide-react";

export const ChatHeader = () => {
  return (
    <header className="h-20 bg-primary/95 border-b border-slate-700 flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        <div className="bg-secondary p-3 rounded-xl">
          <Smartphone className="text-accent" size={24} />
        </div>

        <div>
          <h2 className="text-white font-semibold text-lg">Phone Store AI</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-success rounded-full" />
            <p className="text-slate-400 text-sm">Online</p>
          </div>
        </div>
      </div>

      <button
        aria-label="Toggle dark mode"
        className="p-3 rounded-xl bg-secondary text-slate-300 hover:text-white transition"
      >
        <Moon size={20} />
      </button>
    </header>
  );
};
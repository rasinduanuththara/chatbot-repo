import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import type { Message } from "../types";
import { ProductCard } from "./productCard";

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-3 ${
          isUser
            ? "bg-accent text-white rounded-br-sm"
            : "bg-secondary text-slate-100 rounded-bl-sm"
        }`}
      >
        <div className="prose prose-invert prose-sm max-w-none">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        {message.products && message.products.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-4">
            {message.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <p className="text-xs text-slate-300 mt-2 text-right">
          {message.timestamp}
        </p>
      </div>
    </motion.div>
  );
};
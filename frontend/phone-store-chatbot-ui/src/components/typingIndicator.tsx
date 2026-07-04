import { motion } from "framer-motion";

export const TypingIndicator = () => {
  return (
    <div className="flex justify-start">
      <div className="bg-secondary px-5 py-4 rounded-2xl rounded-bl-sm flex gap-2">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="w-2 h-2 bg-slate-400 rounded-full"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: dot * 0.15,
            }}
          />
        ))}
      </div>
    </div>
  );
};
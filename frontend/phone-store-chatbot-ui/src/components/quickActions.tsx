import { useChatStore } from "../store/chatStore";

const actions = [
  "Show Available Phones",
  "iPhone Models",
  "Samsung Phones",
  "Phones Under Rs.100,000",
  "Store Location",
  "Warranty Information",
];

export const QuickActions = () => {
  const { sendMessage, isLoading } = useChatStore();

  return (
    <div className="flex gap-2 overflow-x-auto pb-3">
      {actions.map((action) => (
        <button
          key={action}
          disabled={isLoading}
          onClick={() => sendMessage(action)}
          className="whitespace-nowrap px-4 py-2 rounded-full bg-secondary text-slate-300 hover:bg-accent hover:text-white transition disabled:opacity-50"
        >
          {action}
        </button>
      ))}
    </div>
  );
};
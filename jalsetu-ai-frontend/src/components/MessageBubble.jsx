export default function MessageBubble({ text, sender }) {
    const isUser = sender === "user";
  
    return (
      <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
        <div
          className={`px-4 py-2 max-w-xs md:max-w-md rounded-2xl text-sm ${
            isUser
              ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-br-none"
              : "bg-gray-800 text-gray-200 rounded-bl-none"
          }`}
        >
          {text}
        </div>
      </div>
    );
  }
  
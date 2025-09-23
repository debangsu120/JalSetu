import { useState } from "react";
import MessageBubble from "./MessageBubble";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { text: "Hello 👋, I’m JalSetu AI. Ask me about groundwater data!", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessage = { text: input, sender: "user" };
    setMessages([...messages, newMessage]);
    setInput("");
    setLoading(true);

    // Simulate AI response (later connect backend API)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Fetching groundwater insights for you 🌊...", sender: "bot" }
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[85vh] w-full max-w-3xl mx-auto bg-black/70 border border-gray-800 rounded-2xl shadow-lg overflow-hidden">
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-700">
        {messages.map((msg, i) => (
          <MessageBubble key={i} text={msg.text} sender={msg.sender} />
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-gray-400 text-sm">
            <span className="animate-bounce">●</span>
            <span className="animate-bounce delay-150">●</span>
            <span className="animate-bounce delay-300">●</span>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-700 p-3 flex items-center">
        <input
          type="text"
          placeholder="Ask about groundwater data..."
          className="flex-1 bg-gray-900 text-white px-4 py-2 rounded-lg focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="ml-3 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold hover:shadow-indigo-500/50 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}

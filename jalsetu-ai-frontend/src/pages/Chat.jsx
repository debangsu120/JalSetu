// src/pages/Chat.jsx
import { useState, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, Bot, User, Languages, RotateCcw, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { LanguageSelector } from "../components/LanguageSelector";
import { sendMessage, startNewSession, getCurrentSessionId } from "../services/chatService";

function Chat() {
  const { language } = useLanguage();
  const { isAuthenticated, user } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  
  // Initial system message based on language
  const getInitialMessage = useCallback(() => {
    const baseMessages = {
      en: "Namaste! I'm JalSetu AI, your groundwater intelligence assistant. Ask me anything about water management, aquifers, or sustainable water practices.",
      hi: "नमस्ते! मैं जलसेतु AI हूँ, आपका भूजल बुद्धिमान सहायक। जल प्रबंधन, जलभृत, या सतत जल प्रथाओं के बारे में कुछ भी पूछें।",
      as: "নমস্কাৰ! মই জলসেতু AI, আপোনাৰ ভূগৰ্ভস্থ জল বুদ্ধিমান সহায়ক। জল ব্যৱস্থাপনা, জলভূত, বা স্থায়ী জল অনুশীলনৰ বিষয়ে কিবা সুধিব পাৰে।"
    };
    
    const loginPrompts = {
      en: isAuthenticated ? "" : "\n\n💡 Tip: Login to save your chat history and get personalized responses!",
      hi: isAuthenticated ? "" : "\n\n💡 सुझाव: अपना चैट इतिहास सहेजने और व्यक्तिगत प्रतिक्रियाएं प्राप्त करने के लिए लॉगिन करें!",
      as: isAuthenticated ? "" : "\n\n💡 পৰামৰ্শ: আপোনাৰ চ্যাট ইতিহাস সংৰক্ষণ কৰিবলৈ আৰু ব্যক্তিগত প্ৰতিক্ৰিয়া পাবলৈ লগইন কৰক!"
    };
    
    const content = (baseMessages[language] || baseMessages.en) + (loginPrompts[language] || loginPrompts.en);
    
    return { role: "assistant", content };
  }, [language, isAuthenticated]);

  const [messages, setMessages] = useState([getInitialMessage()]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Update system message when language changes
  useEffect(() => {
    setMessages([getInitialMessage()]);
  }, [getInitialMessage]);

  // Seed incoming query from Home
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q && q.trim()) {
      setMessages(prev => [...prev, { role: "user", content: q.trim() }]);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const initUnicorn = () => {
      if (!window.UnicornStudio) {
        window.UnicornStudio = { isInitialized: false };
      }
      if (!window.UnicornStudio.isInitialized) {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.30/dist/unicornStudio.umd.js";
        script.defer = true;
        script.onload = () => {
          if (!window.UnicornStudio.isInitialized && window.UnicornStudio && window.UnicornStudio.init) {
            window.UnicornStudio.init();
            window.UnicornStudio.isInitialized = true;
            // Hide watermark/badge if present
            const style = document.createElement('style');
            style.innerHTML = `[data-us-project] a, [data-us-project] .us-watermark, [data-us-project] .unicornstudio-badge { display: none !important; }`;
            document.head.appendChild(style);
          }
        };
        (document.head || document.body).appendChild(script);
      }
    };

    const ric = window.requestIdleCallback || ((cb) => setTimeout(cb, 150));
    const cancelRic = window.cancelIdleCallback || clearTimeout;
    const id = ric(initUnicorn, { timeout: 2000 });
    return () => cancelRic && cancelRic(id);
  }, [prefersReducedMotion]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    
    // Add user message to local state
    const userMessage = { role: "user", content: trimmed };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Send message using the chat service
      const response = await sendMessage(trimmed, language);
      
      if (response.success && response.answer) {
        const text = response.answer.text || getErrorMessage();
        const related = response.related || [];
        
        // Format related data based on language
        const relatedBlock = related.length > 0 ? formatRelatedData(related) : "";
        
        setMessages(prev => [
          ...prev,
          { 
            role: "assistant", 
            content: text + relatedBlock,
            timestamp: new Date().toISOString(),
            sessionId: response.sessionId
          },
        ]);

        // Show warning if chat history is unavailable
        if (response.warning) {
          console.warn('Chat service warning:', response.warning);
        }
      } else {
        setMessages(prev => [
          ...prev,
          { 
            role: "assistant", 
            content: getErrorMessage('api_error'),
            timestamp: new Date().toISOString()
          },
        ]);
      }
    } catch (error) {
      console.error('Chat service error:', error);
      setMessages(prev => [
        ...prev,
        { 
          role: "assistant", 
          content: getErrorMessage('network'),
          timestamp: new Date().toISOString()
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle new chat session
  const handleNewChat = () => {
    startNewSession();
    setMessages([getInitialMessage()]);
  };

  // Get localized error messages
  const getErrorMessage = (type = 'default') => {
    const messages = {
      en: {
        default: "I couldn't generate a response.",
        api_error: "Sorry, something went wrong contacting the AI service.",
        network: "Network error. Please check your connection and try again."
      },
      hi: {
        default: "मैं कोई प्रतिक्रिया उत्पन्न नहीं कर सका।",
        api_error: "क्षमा करें, AI सेवा से संपर्क करने में कोई समस्या हुई।",
        network: "नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।"
      },
      as: {
        default: "মই কোনো প্ৰতিক্ৰিয়া উৎপন্ন কৰিব পৰা নাই।",
        api_error: "ক্ষমা কৰিব, AI সেৱাৰ সৈতে সংযোগ কৰোঁতে সমস্যা হ'ল।",
        network: "নেটৱাৰ্ক ত্ৰুটি। অনুগ্ৰহ কৰি আপোনাৰ সংযোগ পৰীক্ষা কৰক আৰু পুনৰ চেষ্টা কৰক।"
      }
    };
    return messages[language]?.[type] || messages.en[type] || messages.en.default;
  };

  // Format related data based on language
  const formatRelatedData = (related) => {
    const header = {
      en: "\n\nRelated groundwater data (sample):\n",
      hi: "\n\nसंबंधित भूजल डेटा (नमूना):\n",
      as: "\n\nসম্পৰ্কিত ভূগৰ্ভস্থ জলৰ তথ্য (নমুনা):\n"
    };

    const formatItem = (item) => {
      const formats = {
        en: `• ${item.state} / ${item.district}: ${item.level_m} m (updated ${item.updated_at})`,
        hi: `• ${item.state} / ${item.district}: ${item.level_m} मी (अद्यतित ${item.updated_at})`,
        as: `• ${item.state} / ${item.district}: ${item.level_m} মি (আপডেট ${item.updated_at})`
      };
      return formats[language] || formats.en;
    };

    return header[language] + related.slice(0, 5).map(formatItem).join("\n");
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-[#0a0a0a] overflow-hidden">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>
      
      {/* UnicornStudio Background (scaled down, no pointer events) */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            data-us-project="2vttwg8KaBLqVmZFmvYr"
            style={{ width: "720px", height: "720px", maxWidth: "90vw", maxHeight: "90vh" }}
          />
        </div>
      )}
      
      {/* Light Streaks (lighter opacity) */}
      <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent"></div>
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-blue-400/5 to-transparent"></div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-[calc(100vh-80px)] px-4 py-6">
        {/* Glass chat container (reduced blur/shadow) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-4xl h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-3 border-b border-white/10 bg-black/20">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                <Bot size={14} className="text-white" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">JalSetu AI</h2>
                <p className="text-xs text-gray-400">Groundwater Intelligence Assistant</p>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <button
                  onClick={handleNewChat}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg bg-white/10 border border-white/20 hover:bg-white/15 transition-colors duration-200"
                  title="Start new chat"
                >
                  <RotateCcw size={14} className="text-gray-300" />
                  <span className="text-white">New Chat</span>
                </button>
                <LanguageSelector />
                {!isAuthenticated && (
                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg bg-blue-500/20 border border-blue-400/40 hover:bg-blue-500/30 transition-colors duration-200"
                    title="Login for chat history"
                  >
                    <LogIn size={14} className="text-blue-300" />
                    <span className="text-blue-200">Login</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={`flex gap-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-white" />
                  </div>
                )}
                
                <div
                  className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                      : "bg-white/10 border border-white/15 text-gray-200 backdrop-blur-sm"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>

                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center flex-shrink-0">
                    <User size={14} className="text-white" />
                  </div>
                )}
              </motion.div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 justify-start"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="bg-white/10 border border-white/15 text-gray-200 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {language === 'hi' ? 'सोच रहा हूँ...' : 
                       language === 'as' ? 'ভাবি আছোঁ...' : 
                       'Thinking...'}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-5 border-top border-white/10 bg-black/30">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={{
                  en: "Ask about groundwater, aquifers, or water management...",
                  hi: "भूजल, जलभृत, या जल प्रबंधन के बारे में पूछें...",
                  as: "ভূগৰ্ভস্থ জল, জলভূত, বা জল ব্যৱস্থাপনাৰ বিষয়ে সোধক..."
                }[language] || "Ask about groundwater, aquifers, or water management..."}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-cyan-400/40 text-white placeholder-gray-400 backdrop-blur-sm"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-colors duration-200 shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} className="text-white" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Chat;

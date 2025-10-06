"use client";

import { useState, useRef, useEffect } from "react";
import { FiSend, FiMessageCircle, FiUser, FiCpu, FiCopy, FiCheck } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { TbSparkles } from "react-icons/tb";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const copyToClipboard = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(index);
      setTimeout(() => setCopiedMessage(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.reply) {
      setMessages((prev) => [...prev, { role: "ai", text: data.reply }]);
    }
  };

  const quickSuggestions = [
    "What are API rate limits?",
    "Explain free tier limitations",
    "How to handle API throttling?",
    "Best practices for API usage"
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-blue-50 rounded-full opacity-60"></div>
        <div className="absolute bottom-1/3 -right-10 w-96 h-96 bg-gray-50 rounded-full opacity-80"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-2xl h-[85vh] flex flex-col bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
          
          {/* Minimal Header */}
          <div className="bg-white border-b border-gray-200/80 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center shadow-sm">
                <RiRobot2Line className="text-lg text-gray-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">AI Assistant</h1>
                <p className="text-gray-500 text-sm">Understanding new things</p>
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar">
            {messages.length === 0 && (
              <div className="text-center text-gray-600 mt-20">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
                  <TbSparkles className="text-2xl text-gray-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Start a conversation</h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto mb-8">
                  Ask me about API rate limits, free tiers, or best practices for API usage.
                </p>
                
                {/* Quick Suggestions */}
                <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                  {quickSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => setInput(suggestion)}
                      className="px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 text-gray-700 hover:text-gray-900 flex items-center space-x-2"
                    >
                      <FiMessageCircle className="text-gray-400" />
                      <span>{suggestion}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} group`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 border transition-all duration-200 ${
                    msg.role === "user"
                      ? "bg-blue-50 border-blue-200 text-gray-800"
                      : "bg-white border-gray-200 text-gray-700 shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        msg.role === "user" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
                      }`}>
                        {msg.role === "user" ? <FiUser /> : <FiCpu />}
                      </div>
                      <span className="text-sm font-medium text-gray-600">
                        {msg.role === "user" ? "You" : "Assistant"}
                      </span>
                    </div>
                    
                    {/* Copy Button */}
                    <button
                      onClick={() => copyToClipboard(msg.text, i)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-gray-100 rounded"
                    >
                      {copiedMessage === i ? (
                        <FiCheck className="text-green-500 text-sm" />
                      ) : (
                        <FiCopy className="text-gray-400 text-sm" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl p-4 bg-white border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                      <FiCpu />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Assistant</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-500">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    </div>
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-gray-200 bg-white/50 backdrop-blur-sm">
            <form onSubmit={sendMessage} className="flex space-x-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm pr-12"
                  placeholder="Type your message about APIs..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <FiMessageCircle className="text-gray-400" />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-gray-800 text-white rounded-xl px-6 py-3 font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-sm flex items-center space-x-2"
              >
                <span>Send</span>
                <FiSend className="text-sm" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </main>
  );
}
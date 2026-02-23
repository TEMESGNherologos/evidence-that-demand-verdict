
import React, { useState, useRef, useEffect } from 'react';
import { Send, Cpu, MessageSquare } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export const AIChatRoom = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Shalom. I am the Evidence Scholar. How can I assist your investigation today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      // Fix: Always initialize GoogleGenAI inside the call block and use process.env.API_KEY directly.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Fix: Utilize systemInstruction for persona definition and pass user input as contents.
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: userMsg,
        config: { 
          systemInstruction: 'You are a scholarly assistant for "Evidence That Demands a Verdict". Respond with academic rigor, historical accuracy, and the style of Josh McDowell.',
          temperature: 0.6 
        }
      });
      // Fix: Access response.text as a property, not a method.
      setMessages(prev => [...prev, { role: 'ai', text: response.text || "Error processing request." }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', text: "Service temporarily unavailable. Verify API connection." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-3xl p-5 text-sm leading-relaxed ${
              m.role === 'user' 
                ? 'bg-[#D4AF37] text-white shadow-lg rounded-tr-none' 
                : 'bg-gray-50 text-gray-700 border border-gray-100 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 p-4 bg-gray-50 rounded-2xl w-fit">
            <Cpu size={16} className="animate-spin text-[#D4AF37]" />
            <span className="text-xs text-gray-400 font-medium">Scholar is thinking...</span>
          </div>
        )}
      </div>
      <div className="p-4 border-t border-gray-100 bg-white/50 backdrop-blur-sm sticky bottom-0">
        <div className="relative flex items-center">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Search the evidence..."
            className="w-full bg-gray-100 border-none rounded-full py-4 px-6 pr-14 text-sm focus:ring-2 focus:ring-[#D4AF37]/30 transition-all outline-none"
          />
          <button 
            onClick={handleSend}
            className="absolute right-2 p-2.5 gold-gradient text-white rounded-full shadow-lg active:scale-95 transition-transform"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

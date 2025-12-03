import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Greetings. I am Ingrid\'s digital assistant. How may I assist you?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
        scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await getGeminiResponse(userText);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "I seem to be having trouble connecting." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/10 backdrop-blur-sm transition-all duration-500">
      <div 
        className="w-full max-w-md h-[500px] bg-[#fdfbf9] shadow-2xl overflow-hidden flex flex-col border border-[#e5e0dc] relative animate-[fadeIn_0.3s_ease-out]"
        style={{ borderRadius: '2px' }}
      >
        {/* Header */}
        <div className="p-4 border-b border-[#eee] flex justify-between items-center bg-white/50">
          <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500">AI Concierge</span>
          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-black transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-[#fdfbf9]">
          {messages.map((msg, idx) => (
            <div 
                key={idx} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <span className="text-[10px] uppercase tracking-widest text-neutral-300 mb-1">
                {msg.role === 'user' ? 'Visitor' : 'Ingrid AI'}
              </span>
              <div className={`max-w-[85%] text-sm font-light leading-relaxed ${msg.role === 'user' ? 'text-neutral-800 text-right' : 'text-neutral-600'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex flex-col items-start animate-pulse">
                <span className="text-[10px] uppercase tracking-widest text-neutral-300 mb-1">Ingrid AI</span>
                <span className="text-sm font-light text-neutral-400">Thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-[#eee]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your inquiry..."
            className="w-full bg-transparent text-sm font-light outline-none placeholder:text-neutral-300 text-neutral-800"
            autoFocus
          />
        </form>
      </div>
    </div>
  );
};
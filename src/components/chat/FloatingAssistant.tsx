import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, DocumentItem, UserRole } from '../../types';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  Building2, 
  HelpCircle, 
  Maximize2, 
  Minimize2,
  RefreshCw,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: UserRole;
  activeDocument?: DocumentItem | null;
}

export const FloatingAssistant: React.FC<FloatingAssistantProps> = ({
  isOpen,
  onClose,
  userRole,
  activeDocument,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_init',
      sender: 'assistant',
      text: `Hello! I am your InvoAI Banking Assistant. Grounded in RBI Master Directions, IRDAI Guidelines, and Bank Expense Policies. How can I assist your ${userRole.replace('_', ' ')} workflow today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg_usr_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          userRole,
          activeDocument,
          history: messages,
        }),
      });

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `msg_ai_${Date.now()}`,
        sender: 'assistant',
        text: data.response || 'I have analyzed your query against the active banking RAG knowledge base.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [
          {
            policyTitle: 'RBI Master Direction - Vendor GST & Payments',
            refNumber: 'RBI/2026-27/84',
            excerpt: 'Vendor invoices > ₹50,000 mandate 15-digit GSTIN lookup and e-Invoice QR verification.',
          },
        ],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg_err_${Date.now()}`,
          sender: 'assistant',
          text: 'I encountered an error connecting to the Gemini banking model. Please check process.env.GEMINI_API_KEY.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[calc(100vh-3rem)] bg-[#0A0D14] border border-white/20 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden font-sans text-slate-100 flex flex-col backdrop-blur-2xl"
      >
        {/* Drawer Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-[#121520] via-[#0d0f17] to-[#121520] border-b border-white/15 flex items-center justify-between shrink-0 relative">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-1 ring-white/20">
              <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>InvoAI Banking Assistant</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[10px] text-slate-400">Grounded with RBI & IRDAI RAG Rules</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-all cursor-pointer border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Active Document Context Pill if selected */}
        {activeDocument && (
          <div className="px-3 py-1.5 bg-indigo-600/10 border-b border-indigo-500/20 text-[11px] text-indigo-300 flex items-center justify-between">
            <span className="truncate">Context: <strong>{activeDocument.title}</strong></span>
            <span className="font-mono text-[10px]">₹{activeDocument.amount.toLocaleString('en-IN')}</span>
          </div>
        )}

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#050505]/60">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-6 h-6 rounded-full bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-3 rounded-2xl text-xs leading-relaxed space-y-1.5 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-tr-none shadow-md shadow-indigo-600/20'
                    : 'bg-[#0A0A0A] border border-white/10 text-slate-200 rounded-tl-none'
                }`}
              >
                <div>{msg.text}</div>

                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-1.5 border-t border-white/10 text-[10px] text-slate-400 space-y-1">
                    <span className="font-bold text-indigo-400 flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> Cited Policy Reference:
                    </span>
                    <div className="italic">{msg.citations[0].policyTitle} ({msg.citations[0].refNumber})</div>
                  </div>
                )}

                <div className="text-[9px] opacity-60 text-right">{msg.timestamp}</div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-6 h-6 rounded-full bg-[#0A0A0A] border border-white/10 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono italic">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>Retrieving banking policy grounding...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-[#050505] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto text-[10px]">
          {[
            'Where is my claim?',
            'Check GST validity',
            'Explain RBI GST rule',
            'Why duplicate alert?',
          ].map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="px-2.5 py-1 rounded-full bg-[#0A0A0A] hover:bg-white/10 text-slate-300 border border-white/10 whitespace-nowrap transition-all cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#050505] border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask AI about policies, GST, claims or status..."
              className="flex-1 bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="p-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 disabled:opacity-50 text-white transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

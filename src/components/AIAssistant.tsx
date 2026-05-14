import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  Bot, 
  Sparkles, 
  User,
  CheckCircle2,
  StickyNote,
  Calendar as CalendarIcon,
  Loader2
} from 'lucide-react';
import { processAIRequest } from '../services/geminiService';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode?: boolean;
  onActionEdit?: (type: 'task' | 'note' | 'event', data: any) => void;
  onConfirmSave?: (type: 'task' | 'note' | 'event', data: any) => void;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'task' | 'note' | 'event';
  data?: any;
  isSaved?: boolean;
}

export default function AIAssistant({ isOpen, onClose, onActionEdit, onConfirmSave, isDarkMode }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: "Hello! I'm your TaskFlow assistant. I can help you create tasks, notes, and events. What's on your mind?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleConfirmSave = (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (message && message.type && message.data) {
      onConfirmSave?.(message.type, message.data);
    }

    setMessages(prev => prev.map(m => 
      m.id === messageId ? { ...m, isSaved: true, content: `Successfully saved: "${m.data.title}"` } : m
    ));
    
    // Provide tactile feedback if available
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await processAIRequest(input);
      
      let assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text || "I've processed your request."
      };

      if (response.functionCalls) {
        const call = response.functionCalls[0];
        if (call.name === 'createTask') {
          assistantMessage.type = 'task';
          assistantMessage.data = call.args;
          assistantMessage.content = `I've prepared a new task: "${call.args.title}". Would you like me to save it?`;
        } else if (call.name === 'createNote') {
          assistantMessage.type = 'note';
          assistantMessage.data = call.args;
          assistantMessage.content = `I've drafted a note: "${call.args.title}". Should I add it to your collection?`;
        } else if (call.name === 'createEvent') {
          assistantMessage.type = 'event';
          assistantMessage.data = call.args;
          assistantMessage.content = `I've set up an event: "${call.args.title}" at ${call.args.time}. Is this correct?`;
        }
      }

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I encountered an error. Please check your AI settings."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[80]"
          />

          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] shadow-2xl z-[90] flex flex-col h-[85vh] overflow-hidden transition-colors ${
              isDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
            }`}
          >
            {/* Header */}
            <div className={`flex justify-between items-center px-6 py-4 border-b transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  <Bot size={24} />
                </div>
                <div>
                  <h2 className={`text-lg font-bold leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Task Assistant</h2>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">AI Powered</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className={`p-2 rounded-full transition-colors ${
                  isDarkMode ? 'bg-slate-800 text-slate-500 hover:text-slate-300' : 'bg-slate-50 text-slate-400 hover:text-slate-600'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-6 py-6 space-y-4"
            >
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 rounded-2xl text-sm transition-colors ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-100' 
                        : isDarkMode 
                          ? 'bg-slate-900 text-slate-300 rounded-tl-none border border-slate-800 shadow-sm'
                          : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm'
                    }`}>
                      {msg.content}
                    </div>

                    {/* AI Action Preview */}
                    {msg.type && (
                      <div className={`mt-3 w-full rounded-2xl p-4 border shadow-sm border-l-4 border-l-indigo-500 transition-colors ${
                        isDarkMode ? 'bg-slate-900 border-indigo-900/50' : 'bg-white border-indigo-100'
                      }`}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'bg-indigo-950 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                            {msg.type === 'task' && <CheckCircle2 size={16} />}
                            {msg.type === 'note' && <StickyNote size={16} />}
                            {msg.type === 'event' && <CalendarIcon size={16} />}
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                            Generated {msg.type}
                          </span>
                        </div>
                        <h4 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{msg.data.title}</h4>
                        {!msg.isSaved ? (
                          <div className="flex items-center justify-between mt-3 gap-2">
                            <button 
                              onClick={() => handleConfirmSave(msg.id)}
                              className="flex-1 py-1.5 rounded-lg bg-indigo-600 text-white text-[10px] font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-100"
                            >
                              Confirm & Save
                            </button>
                            <button 
                              onClick={() => onActionEdit?.(msg.type!, msg.data)}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                                isDarkMode ? 'bg-slate-800 text-slate-400 hover:text-slate-300' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                              }`}
                            >
                              Edit
                            </button>
                          </div>
                        ) : (
                          <div className={`flex items-center gap-2 mt-3 font-bold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg w-fit ${
                            isDarkMode ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                          }`}>
                            <CheckCircle2 size={12} />
                            Saved to your list
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className={`p-4 rounded-2xl rounded-tl-none border shadow-sm flex items-center gap-2 transition-colors ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                  }`}>
                    <Loader2 size={16} className="animate-spin text-indigo-600" />
                    <span className={`text-xs font-medium italic ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Assistant is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className={`p-6 border-t transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="relative flex items-center gap-2">
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Try 'Remind me to buy milk tomorrow'..."
                    className={`w-full border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 transition-colors ${
                      isDarkMode ? 'bg-slate-950 text-white placeholder:text-slate-600' : 'bg-slate-100 text-slate-900 placeholder:text-slate-400'
                    }`}
                  />
                  <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-600" size={20} />
                </div>
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className={`w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center disabled:opacity-50 disabled:bg-slate-400 shadow-lg active:scale-95 transition-all ${
                    isDarkMode ? 'shadow-indigo-900/40' : 'shadow-indigo-100'
                  }`}
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

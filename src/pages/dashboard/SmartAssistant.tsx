import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function SmartAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'أهلاً بك في المساعد الذكي لـ "عدالتك". كيف يمكنني مساعدتك اليوم في استفساراتك القانونية؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text,
          history: messages
        })
      });

      if (!response.ok) throw new Error('Failed to fetch response');
      
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'model', text: data.text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'عذراً، حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة لاحقاً.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add a toast here
  };

  const clearChat = () => {
    setMessages([{ role: 'model', text: 'تم مسح المحادثة. كيف يمكنني مساعدتك؟' }]);
  };

  const suggestedQuestions = [
    "كيف أرفع دعوى طلاق؟",
    "ما هي حقوقي كمستأجر؟",
    "اشرح لي قانون العمل الجزائري"
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-220px)] md:h-[calc(100vh-140px)] w-full max-w-full">
      
      {/* Sidebar - History & suggestions (Desktop) */}
      <div className="hidden md:flex w-64 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex-col gap-4 text-right shrink-0">
        <h3 className="font-bold text-primary mb-2">أسئلة مقترحة</h3>
        <div className="flex flex-col gap-2">
          {suggestedQuestions.map((q, idx) => (
            <button 
              key={idx} 
              onClick={() => handleSend(q)}
              className="text-right p-3 rounded-lg bg-gray-50 text-sm hover:bg-gray-100 transition-colors text-gray-700 border border-gray-100"
            >
              {q}
            </button>
          ))}
        </div>
        
        <div className="mt-auto">
          <button 
            onClick={clearChat}
            className="w-full flex items-center justify-center gap-2 p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors text-sm font-semibold "
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
            مسح المحادثة
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden relative min-w-0">
        
        {/* Chat Header */}
        <div className="bg-primary p-3 md:p-4 flex justify-between items-center text-white  shrink-0">
          <div className="flex items-center gap-3 ">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined filled text-accent text-xl md:text-2xl">psychology</span>
            </div>
            <div className="text-right">
              <h3 className="font-bold text-sm md:text-base">المساعد القانوني</h3>
              <p className="text-[10px] md:text-xs text-gray-300">مدعوم بالذكاء الاصطناعي</p>
            </div>
          </div>
          <button className="md:hidden text-white/80 hover:text-white p-2" onClick={clearChat}>
            <span className="material-symbols-outlined text-[20px]">delete</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex font-sans w-full",
                  msg.role === 'user' ? "justify-start" : "justify-end"
                )}
              >
                <div className={cn(
                  "max-w-[90%] md:max-w-[70%] p-3 md:p-4 rounded-2xl relative group",
                  msg.role === 'user' 
                    ? "bg-primary text-white rounded-tl-sm text-right" 
                    : "bg-gray-100 text-gray-800 rounded-tr-sm text-right"
                )}>
                  {msg.role === 'model' && (
                    <button 
                      onClick={() => copyToClipboard(msg.text)}
                      className="absolute left-2 -bottom-2 translate-y-full opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-white shadow-sm border border-gray-200 rounded-md text-gray-500 hover:text-primary z-10"
                      title="نسخ الجواب"
                    >
                      <span className="material-symbols-outlined text-[16px]">content_copy</span>
                    </button>
                  )}
                  {msg.role === 'user' ? (
                    <p className="text-xs md:text-sm whitespace-pre-wrap">{msg.text}</p>
                  ) : (
                    <div className="text-xs md:text-sm prose prose-sm max-w-none prose-p:leading-relaxed prose-blue dir-rtl prose-headings:font-bold prose-headings:text-sm md:prose-headings:text-base">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
              <div className="bg-gray-100 p-4 rounded-2xl rounded-tr-sm flex items-center gap-1.5 w-16">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Disclaimer */}
        <div className="text-center p-2 bg-yellow-50 text-yellow-800 text-[10px] md:text-xs border-t border-yellow-100 shrink-0">
          تنبيه: هذا مساعد معلوماتي فقط. الردود ليست استشارة قانونية رسمية ولا تعتبر بديلاً عن محامٍ مختص.
        </div>

        {/* Input Area */}
        <div className="p-3 md:p-4 bg-white border-t border-gray-100 shrink-0">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2 "
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك القانوني..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 md:px-4 md:py-3 text-right text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all min-w-0"
              dir="rtl"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="shrink-0 w-10 h-10 md:w-12 md:h-12 bg-accent text-dark rounded-xl flex items-center justify-center hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[20px] md:text-[24px] rotate-180">send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

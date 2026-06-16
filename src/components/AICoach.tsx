import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Zap, Dumbbell, Brain, Coffee } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "WAKE UP! IT'S TIME TO CRUSH YOUR GOALS! I'm your AI Coach, and I'm here to push you to the limit. What are we dominating today?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const responses = {
    workout: [
      "LET'S GOOO! Try this: 50 Burpees, 50 Push-ups, and a 2km run. NO EXCUSES!",
      "STRENGTH IS CHOICE! Give me 4 sets of 12 squats and finish with a 3-minute plank. YOU GOT THIS!",
      "ATHLETIC PERFORMANCE ONLY! Sprint for 30s, rest for 30s. Repeat 10 times. MOVE!",
    ],
    lazy: [
      "LAZINESS IS THE ENEMY! Get up right now and do 20 jumping jacks. ACTION CURES FEAR!",
      "THE VERSION OF YOU THAT SUCCEEDS DOESN'T FEEL LIKE IT EITHER. DO IT ANYWAY!",
      "DISCIPLINE > MOTIVATION. Put your shoes on. That's all you have to do for now. GO!",
    ],
    default: [
      "ABSORB THE KNOWLEDGE! Keep pushing, keep learning, and stay focused. YOU ARE A BEAST!",
      "CONSISTENCY IS THE KEY TO THE KINGDOM! Don't stop now, you're just getting started!",
      "HIGH ENERGY! HIGH FOCUS! Let's make today legendary!",
    ],
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiText = '';
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('workout') || lowerInput.includes('training')) {
        aiText = responses.workout[Math.floor(Math.random() * responses.workout.length)];
      } else if (lowerInput.includes('lazy') || lowerInput.includes('tired') || lowerInput.includes('sleepy')) {
        aiText = responses.lazy[Math.floor(Math.random() * responses.lazy.length)];
      } else {
        aiText = responses.default[Math.floor(Math.random() * responses.default.length)];
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-180px)]">
      <header className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-[#CCFF00] rounded-2xl flex items-center justify-center">
          <Zap className="text-black w-7 h-7 fill-current" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Coach <span className="neon-green">MAX</span></h1>
          <p className="text-xs text-[#CCFF00] font-bold animate-pulse">● HIGH ENERGY MODE ACTIVE</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-4 scrollbar-none">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`max-w-[85%] p-4 rounded-2xl ${
                msg.sender === 'ai'
                  ? 'bg-card border border-white/10 self-start rounded-tl-none'
                  : 'bg-[#00F0FF] text-black font-medium self-end rounded-tr-none'
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card border border-white/10 p-4 rounded-2xl rounded-tl-none self-start"
            >
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#CCFF00] rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button 
            onClick={() => setInput("I'm feeling lazy today...")}
            className="whitespace-nowrap bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-medium hover:bg-white/10"
          >
            😫 I'm feeling lazy
          </button>
          <button 
            onClick={() => setInput("Suggest a quick workout")}
            className="whitespace-nowrap bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-medium hover:bg-white/10"
          >
            💪 Quick workout
          </button>
          <button 
            onClick={() => setInput("How to stay focused?")}
            className="whitespace-nowrap bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-medium hover:bg-white/10"
          >
            🧠 Focus tips
          </button>
        </div>
        
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Talk to Coach MAX..."
            className="flex-1 bg-card border border-white/10 rounded-2xl p-4 outline-none focus:border-[#CCFF00]/50 transition-colors"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-[#CCFF00] text-black p-4 rounded-2xl hover:scale-105 active:scale-95 transition-transform"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;

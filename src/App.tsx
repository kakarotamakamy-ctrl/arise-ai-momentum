import React, { useState } from 'react';
import { LayoutDashboard, Dumbbell, CheckCircle, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';
import WorkoutTracker from './components/WorkoutTracker';
import HabitHub from './components/HabitHub';
import AICoach from './components/AICoach';
import { Toaster } from './components/ui/sonner';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'fitness': return <WorkoutTracker />;
      case 'habits': return <HabitHub />;
      case 'coach': return <AICoach />;
      default: return <Dashboard />;
    }
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'fitness', icon: Dumbbell, label: 'Workout' },
    { id: 'habits', icon: CheckCircle, label: 'Habits' },
    { id: 'coach', icon: MessageSquare, label: 'Coach' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black">
      <div className="max-w-md mx-auto px-6 pt-12 min-h-screen pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/5 pb-8 pt-4 px-6 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                activeTab === item.id ? 'text-[#CCFF00] scale-110' : 'text-muted-foreground hover:text-white'
              }`}
            >
              <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'fill-[#CCFF00]/10' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
      <Toaster position="top-center" theme="dark" />
    </div>
  );
}
export default App;

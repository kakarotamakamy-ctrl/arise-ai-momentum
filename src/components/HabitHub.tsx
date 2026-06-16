import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, BookOpen, Brain, Sparkles, Heart } from 'lucide-react';

interface Habit {
  id: string;
  name: string;
  completed: boolean;
  icon: React.ReactNode;
}

const HabitHub: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', name: 'Meditation', completed: false, icon: <Brain className="w-5 h-5" /> },
    { id: '2', name: 'Study/Learning', completed: true, icon: <BookOpen className="w-5 h-5" /> },
    { id: '3', name: 'Deep Work', completed: false, icon: <Sparkles className="w-5 h-5" /> },
  ]);

  const [gratitude, setGratitude] = useState(['', '', '']);

  const toggleHabit = (id: string) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  const handleGratitudeChange = (index: number, value: string) => {
    const newGratitude = [...gratitude];
    newGratitude[index] = value;
    setGratitude(newGratitude);
  };

  return (
    <div className="flex flex-col gap-8 pb-24">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Growth <span className="neon-green">Hub</span></h1>
        <p className="text-muted-foreground">Master your daily routines</p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Daily Habits</h2>
        <div className="flex flex-col gap-3">
          {habits.map((habit) => (
            <button
              key={habit.id}
              onClick={() => toggleHabit(habit.id)}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                habit.completed 
                  ? 'bg-[#CCFF00]/10 border-[#CCFF00]/30' 
                  : 'bg-card border-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl ${habit.completed ? 'text-[#CCFF00]' : 'text-muted-foreground'}`}>
                  {habit.icon}
                </div>
                <span className={`font-medium ${habit.completed ? 'text-[#CCFF00]' : 'text-white'}`}>
                  {habit.name}
                </span>
              </div>
              {habit.completed ? (
                <CheckCircle2 className="w-6 h-6 text-[#CCFF00]" />
              ) : (
                <Circle className="w-6 h-6 text-white/20" />
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-card p-6 rounded-3xl border border-white/5 flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-500 fill-red-500" />
          <h2 className="text-xl font-bold">Gratitude Journal</h2>
        </div>
        <p className="text-sm text-muted-foreground -mt-4">Three things you're thankful for today</p>
        
        <div className="flex flex-col gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#CCFF00] font-bold text-lg">
                {i + 1}
              </span>
              <input
                type="text"
                placeholder="I am grateful for..."
                className="w-full bg-black border border-white/5 rounded-2xl p-4 pl-10 outline-none focus:border-[#CCFF00]/50 transition-colors placeholder:text-white/20"
                value={gratitude[i]}
                onChange={(e) => handleGratitudeChange(i, e.target.value)}
              />
            </div>
          ))}
        </div>
        
        <button 
          className="bg-white text-black font-bold py-4 rounded-2xl mt-2 active:scale-95 transition-transform"
          onClick={() => {
            alert('Journal entry saved locally!');
          }}
        >
          Save Daily Entry
        </button>
      </section>
    </div>
  );
};

export default HabitHub;

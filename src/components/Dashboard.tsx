import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Flame, Trophy } from 'lucide-react';
import { Progress } from './ui/progress';

const Dashboard: React.FC = () => {
  const [water, setWater] = useState(0);
  const [progress, setProgress] = useState(65);
  const [streak, setStreak] = useState(12);

  const addWater = () => {
    if (water < 8) setWater(prev => prev + 1);
  };

  return (
    <div className="flex flex-col gap-8 pb-24">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Daily <span className="neon-green">Focus</span></h1>
          <p className="text-muted-foreground">Thursday, Oct 24</p>
        </div>
        <div className="flex items-center gap-2 bg-card p-2 rounded-xl border border-white/5">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
          <span className="font-bold">{streak} Day Streak</span>
        </div>
      </header>

      <section className="flex flex-col items-center justify-center py-8 relative">
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="110"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-white/5"
            />
            <motion.circle
              cx="128"
              cy="128"
              r="110"
              stroke="#CCFF00"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 110}
              initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
              animate={{ strokeDashoffset: (2 * Math.PI * 110) * (1 - progress / 100) }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold">{progress}%</span>
            <span className="text-muted-foreground text-sm uppercase tracking-widest">Complete</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <div className="bg-card p-5 rounded-3xl border border-white/5 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Droplets className="w-6 h-6 text-[#00F0FF]" />
            </div>
            <button 
              onClick={addWater}
              className="text-2xl w-8 h-8 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              +
            </button>
          </div>
          <div>
            <h3 className="font-medium text-lg">Hydration</h3>
            <p className="text-muted-foreground text-sm">{water}/8 Cups</p>
          </div>
          <div className="flex gap-1">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 flex-1 rounded-full transition-colors ${i < water ? 'bg-[#00F0FF]' : 'bg-white/10'}`} 
              />
            ))}
          </div>
        </div>

        <div className="bg-card p-5 rounded-3xl border border-white/5 flex flex-col gap-4">
          <div className="p-2 bg-yellow-500/10 rounded-lg w-fit">
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
          <div>
            <h3 className="font-medium text-lg">Daily Goal</h3>
            <p className="text-muted-foreground text-sm">Finish all tasks</p>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
      </section>

      <section className="bg-card p-6 rounded-3xl border border-white/5">
        <h3 className="text-lg font-bold mb-4">Upcoming Task</h3>
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
          <div className="w-12 h-12 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center">
            <Flame className="text-[#CCFF00]" />
          </div>
          <div className="flex-1">
            <p className="font-medium">Push Day Workout</p>
            <p className="text-xs text-muted-foreground">60 Minutes • High Intensity</p>
          </div>
          <div className="text-xs font-bold text-[#CCFF00] bg-[#CCFF00]/10 px-2 py-1 rounded">
            START
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

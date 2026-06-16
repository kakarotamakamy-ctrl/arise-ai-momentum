import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Timer, Plus, Trash2, Play, Pause, RotateCcw } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
}

const WorkoutTracker: React.FC = () => {
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: '1', name: 'Bench Press', sets: 4, reps: 10 },
    { id: '2', name: 'Squats', sets: 3, reps: 12 },
  ]);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newExercise, setNewExercise] = useState({ name: '', sets: 3, reps: 10 });

  useEffect(() => {
    let interval: any;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const addExercise = () => {
    if (!newExercise.name) return;
    setExercises([...exercises, { ...newExercise, id: Math.random().toString(36).substr(2, 9) }]);
    setNewExercise({ name: '', sets: 3, reps: 10 });
    setShowAddForm(false);
  };

  const deleteExercise = (id: string) => {
    setExercises(exercises.filter(e => e.id !== id));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Workout <span className="neon-blue">Tracker</span></h1>
        <Dumbbell className="w-8 h-8 text-[#00F0FF]" />
      </header>

      <section className="bg-card p-6 rounded-3xl border border-white/5 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-muted-foreground uppercase tracking-widest text-xs font-bold">
          <Timer className="w-4 h-4" />
          Rest Timer
        </div>
        <div className="text-6xl font-black tabular-nums">{formatTime(timeLeft)}</div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsTimerRunning(!isTimerRunning)}
            className={`p-4 rounded-full transition-colors ${isTimerRunning ? 'bg-white/10 text-white' : 'bg-[#00F0FF] text-black'}`}
          >
            {isTimerRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
          </button>
          <button 
            onClick={() => { setTimeLeft(60); setIsTimerRunning(false); }}
            className="p-4 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Today's Exercises</h2>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="p-2 bg-[#CCFF00] text-black rounded-lg hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <AnimatePresence>
          {showAddForm && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/5 p-4 rounded-2xl border border-white/10 flex flex-col gap-4"
            >
              <input 
                type="text" 
                placeholder="Exercise name"
                className="bg-black border border-white/10 rounded-xl p-3 outline-none focus:border-[#CCFF00] transition-colors"
                value={newExercise.name}
                onChange={e => setNewExercise({...newExercise, name: e.target.value})}
              />
              <div className="flex gap-4">
                <div className="flex-1 flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground ml-1">Sets</span>
                  <input 
                    type="number" 
                    className="bg-black border border-white/10 rounded-xl p-3 outline-none"
                    value={newExercise.sets}
                    onChange={e => setNewExercise({...newExercise, sets: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground ml-1">Reps</span>
                  <input 
                    type="number" 
                    className="bg-black border border-white/10 rounded-xl p-3 outline-none"
                    value={newExercise.reps}
                    onChange={e => setNewExercise({...newExercise, reps: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              <button 
                onClick={addExercise}
                className="bg-[#CCFF00] text-black font-bold py-3 rounded-xl hover:opacity-90"
              >
                Add Exercise
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-3">
          {exercises.map((ex) => (
            <motion.div 
              layout
              key={ex.id}
              className="bg-card p-4 rounded-2xl border border-white/5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center font-bold text-[#CCFF00]">
                  {ex.sets}
                </div>
                <div>
                  <p className="font-bold">{ex.name}</p>
                  <p className="text-xs text-muted-foreground">{ex.sets} sets • {ex.reps} reps</p>
                </div>
              </div>
              <button 
                onClick={() => deleteExercise(ex.id)}
                className="p-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WorkoutTracker;

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings2, 
  Bell, 
  Coffee,
  Brain,
  Timer
} from 'lucide-react';

export default function FocusTimer({ isDarkMode }: { isDarkMode?: boolean }) {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Default 25 mins
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [customTime, setCustomTime] = useState(25);
  const [showSettings, setShowSettings] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      handleTimerComplete();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleTimerComplete = () => {
    setIsActive(false);
    setIsFinished(true);
    // Simple notification sound or visual alert
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? customTime * 60 : 5 * 60);
    setIsFinished(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'focus' 
    ? (timeLeft / (customTime * 60)) * 100 
    : (timeLeft / (5 * 60)) * 100;

  return (
    <div className="space-y-8 py-4 flex flex-col items-center min-h-[70vh] justify-center">
      {/* Mode Selector */}
      <div className={`flex p-1 rounded-2xl w-full max-w-[280px] transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
        <button 
          onClick={() => { setMode('focus'); setTimeLeft(customTime * 60); setIsActive(false); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all
            ${mode === 'focus' 
              ? isDarkMode ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-indigo-600 shadow-sm' 
              : isDarkMode ? 'text-slate-500 hover:text-slate-400' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Brain size={14} />
          Focus
        </button>
        <button 
          onClick={() => { setMode('break'); setTimeLeft(5 * 60); setIsActive(false); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all
            ${mode === 'break' 
              ? isDarkMode ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white text-emerald-600 shadow-sm' 
              : isDarkMode ? 'text-slate-500 hover:text-slate-400' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Coffee size={14} />
          Break
        </button>
      </div>

      {/* Main Timer Display */}
      <div className="relative flex items-center justify-center w-72 h-72">
        {/* Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="144"
            cy="144"
            r="130"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className={isDarkMode ? "text-slate-800" : "text-slate-100"}
          />
          <motion.circle
            cx="144"
            cy="144"
            r="130"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            style={{ pathLength: progress / 100 }}
            className={`transition-colors duration-1000 ${mode === 'focus' ? 'text-indigo-600' : 'text-emerald-500'}`}
          />
        </svg>

        {/* Time Text */}
        <div className="text-center z-10">
          <motion.h2 
            key={timeLeft}
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-6xl font-black tracking-tighter transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
          >
            {formatTime(timeLeft)}
          </motion.h2>
          <p className={`text-xs font-bold uppercase tracking-[0.2em] mt-2 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            {mode === 'focus' ? 'Time to work' : 'Take a breath'}
          </p>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-6">
        <button 
          onClick={() => setShowSettings(true)}
          className={`p-4 rounded-full transition-all ${
            isDarkMode ? 'text-slate-500 hover:text-indigo-400 hover:bg-slate-800' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
          }`}
        >
          <Settings2 size={24} />
        </button>

        <button 
          onClick={toggleTimer}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl active:scale-90 transition-all
            ${isActive ? isDarkMode ? 'bg-white text-slate-900' : 'bg-slate-900' : 'bg-indigo-600'} ${isDarkMode ? 'shadow-indigo-900/20' : 'shadow-indigo-100'}`}
        >
          {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={resetTimer}
          className={`p-4 rounded-full transition-all ${
            isDarkMode ? 'text-slate-500 hover:text-indigo-400 hover:bg-slate-800' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
          }`}
        >
          <RotateCcw size={24} />
        </button>
      </div>

      {/* Quick Presets */}
      <div className="flex gap-3 pt-4">
        {[15, 25, 45, 60].map(mins => (
          <button 
            key={mins}
            onClick={() => { setCustomTime(mins); setTimeLeft(mins * 60); setMode('focus'); setIsActive(false); }}
            className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all shadow-sm ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-800 text-slate-400 hover:border-indigo-800 hover:text-indigo-500' 
                : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200 hover:text-indigo-600'
            }`}
          >
            {mins}m
          </button>
        ))}
      </div>

      {/* Completion Notification */}
      <AnimatePresence>
        {isFinished && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed top-24 left-6 right-6 z-[100]"
          >
            <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-2xl flex items-center gap-4 border border-white/10">
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center shrink-0">
                <Bell size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm">Focus Session Finished</h4>
                <p className="text-white/60 text-[10px]">Great job! Ready for a 5-minute break?</p>
              </div>
              <button 
                onClick={() => { setIsFinished(false); setMode('break'); setTimeLeft(5 * 60); }}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
              >
                Start Break
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal (Simplified) */}
      <AnimatePresence>
        {showSettings && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[80]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] p-8 z-[90] space-y-6 transition-colors ${
                isDarkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
              }`}
            >
              <h3 className={`text-xl font-bold flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                <Timer size={20} className="text-indigo-600" />
                Timer Settings
              </h3>
              
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Focus Duration (minutes)</label>
                <input 
                  type="range" 
                  min="1" 
                  max="120" 
                  value={customTime}
                  onChange={(e) => setCustomTime(parseInt(e.target.value))}
                  className="w-full accent-indigo-600"
                />
                <div className={`flex justify-between text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-900'}`}>
                  <span>1m</span>
                  <span className={`text-lg px-3 py-1 rounded-lg ${isDarkMode ? 'bg-indigo-900/30 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>{customTime} mins</span>
                  <span>120m</span>
                </div>
              </div>

              <div className={`flex items-center justify-between p-4 rounded-2xl ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
                <div className="flex items-center gap-3">
                  <Bell size={18} className="text-slate-500" />
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Notification Sound</span>
                </div>
                <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>

              <button 
                onClick={() => { setShowSettings(false); setTimeLeft(customTime * 60); setIsActive(false); }}
                className={`w-full py-4 rounded-2xl font-bold transition-colors ${isDarkMode ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'}`}
              >
                Apply Settings
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

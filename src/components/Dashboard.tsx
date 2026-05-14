import { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Award,
  ArrowRight,
  Plus,
  Sparkles,
  Bot
} from 'lucide-react';
import { Task } from '../types';

export default function Dashboard({ 
  tasks,
  onToggleTask,
  onOpenAI, 
  onAddTask,
  onViewCategories,
  isDarkMode
}: { 
  tasks: Task[],
  onToggleTask: (id: number) => void,
  onOpenAI?: () => void, 
  onAddTask?: () => void,
  onViewCategories?: () => void,
  isDarkMode?: boolean
}) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const stats = [
    { label: 'Completed', value: tasks.filter(t => t.completed).length.toString(), icon: <CheckCircle2 className="text-emerald-500" /> },
    { label: 'Pending', value: tasks.filter(t => !t.completed).length.toString(), icon: <Clock className="text-amber-500" /> },
    { label: 'Total', value: tasks.length.toString(), icon: <Award className="text-indigo-500" /> },
  ];

  const categories = ['Health', 'Work', 'Personal', 'Study', 'Finance'];

  const filteredTasks = selectedCategory 
    ? tasks.filter(t => t.category === selectedCategory)
    : tasks;

  return (
    <div className="space-y-8 py-4">
      {/* Event Planner Widget */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-6 text-white shadow-lg shadow-indigo-100 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest">Next Event</span>
              <h3 className="text-xl font-bold">Design Sync Meeting</h3>
              <div className="flex items-center gap-2 mt-2 text-indigo-100 text-xs">
                <Clock size={12} />
                <span>09:00 AM - 10:30 AM</span>
              </div>
            </div>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Award className="text-white" size={24} />
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => alert('Joining meeting...')}
              className="flex-1 bg-white text-indigo-600 py-3 rounded-xl text-sm font-bold shadow-sm hover:bg-indigo-50 active:scale-95 transition-all"
            >
              Join Event
            </button>
            <button 
              onClick={onAddTask}
              className="bg-indigo-500/50 text-white p-3 rounded-xl hover:bg-indigo-500 active:scale-95 transition-all"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-400/20 rounded-full -ml-10 -mb-10 blur-xl"></div>
      </section>

      {/* AI Magic Widget */}
      <section 
        onClick={onOpenAI}
        className="card bg-slate-900 border-none p-5 relative overflow-hidden group cursor-pointer active:scale-95 transition-all shadow-lg"
      >
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            <Bot size={24} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-white font-bold text-base font-sans">Magic Assistant</h3>
              <Sparkles className="text-amber-400 animate-pulse" size={14} />
            </div>
            <p className="text-slate-400 text-xs mt-1">Talk to AI to create tasks & notes</p>
          </div>
          <ArrowRight className="text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" size={20} />
        </div>
        {/* Glow effect */}
        <div className="absolute -right-8 -top-8 w-24 h-24 bg-indigo-600/20 rounded-full blur-2xl group-hover:bg-indigo-600/40 transition-all"></div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <div key={i} className={`card flex flex-col items-center justify-center p-3 text-center transition-colors cursor-default ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white hover:border-indigo-100'}`}>
            <div className={`mb-2 p-1 rounded-lg ${isDarkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>{stat.icon}</div>
            <span className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{stat.value}</span>
            <span className={`text-[10px] uppercase tracking-tight ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Categories Row */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Categories</h2>
          <button 
            onClick={onViewCategories}
            className="text-indigo-600 text-sm font-medium flex items-center gap-1 hover:underline underline-offset-4 transition-all"
          >
            See all <ArrowRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              className={`card whitespace-nowrap py-2 px-4 text-sm font-medium transition-all
                ${selectedCategory === cat 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                  : isDarkMode 
                    ? 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-300' 
                    : 'bg-white hover:bg-slate-50 hover:border-indigo-100 text-slate-600'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Task List */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {selectedCategory ? `${selectedCategory} Tasks` : "Today's Tasks"}
          </h2>
          <span className="text-slate-400 text-sm font-medium">{filteredTasks.length} {selectedCategory ? 'Found' : 'Today'}</span>
        </div>
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div 
              key={task.id} 
              onClick={() => onToggleTask(task.id)}
              className={`card group transition-colors cursor-pointer ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white hover:border-indigo-100'}`}
            >
              <div className="flex items-center gap-4">
                <button 
                  className={`transition-colors focus:outline-none ${isDarkMode ? 'text-slate-700 hover:text-indigo-500' : 'text-slate-300 hover:text-indigo-500'}`}
                  onClick={(e) => { e.stopPropagation(); onToggleTask(task.id); }}
                >
                  {task.completed ? <CheckCircle2 size={24} className="text-indigo-500" /> : <Circle size={24} />}
                </button>
                <div className="flex-1">
                  <h3 className={`font-medium ${task.completed ? 'text-slate-500 line-through' : isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {task.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-semibold transition-colors ${
                      isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {task.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      {task.time}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Productivity Card */}
      <div className="card bg-indigo-600 text-white p-6 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-1">Your Productivity</h3>
          <p className="text-indigo-100 text-sm mb-4">You've completed 75% of your tasks this week. Keep it up!</p>
          <button 
            onClick={() => alert('Analytics feature coming soon!')}
            className="bg-white text-indigo-600 px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-indigo-50 active:scale-95 transition-all"
          >
            View Analytics
          </button>
        </div>
        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl transition-all group-hover:scale-110"></div>
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Award size={64} />
        </div>
      </div>
    </div>
  );
}

import { useState, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Tag as TagIcon, 
  Folder, 
  Calendar as CalendarIcon, 
  AlignLeft,
  MapPin,
  ChevronDown,
  AlertCircle
} from 'lucide-react';

interface TaskCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode?: boolean;
  onSave?: (data: {
    title: string;
    category: string;
    priority: 'low' | 'medium' | 'high';
    details: string;
    location: string;
    tags: string[];
    time: string;
  }) => void;
}

export default function TaskCreator({ isOpen, onClose, onSave, isDarkMode }: TaskCreatorProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');

  const handleSave = () => {
    if (!title.trim()) return;
    onSave?.({
      title,
      category,
      priority,
      details,
      location,
      tags,
      time: '12:00 PM' // Default for now
    });
    // Reset state
    setTitle('');
    setDetails('');
    setLocation('');
    setCategory('Personal');
    setPriority('medium');
    setTags([]);
  };

  const categories = ['Personal', 'Work', 'Health', 'Finance', 'Study', 'Shopping'];
  const priorities = [
    { id: 'low', label: 'Low', color: 'bg-emerald-500' },
    { id: 'medium', label: 'Medium', color: 'bg-amber-500' },
    { id: 'high', label: 'High', color: 'bg-rose-500' },
  ];

  const handleAddTag = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && currentTag.trim()) {
      if (!tags.includes(currentTag.trim())) {
        setTags([...tags, currentTag.trim()]);
      }
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
          />

          {/* Modal Bottom Sheet */}
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] shadow-2xl z-[70] flex flex-col max-h-[90vh] transition-colors ${
              isDarkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
            }`}
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className={`w-12 h-1.5 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
            </div>

            <div className="flex justify-between items-center px-6 py-4">
              <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>New Task</h2>
              <button 
                onClick={onClose}
                className={`p-2 rounded-full transition-colors ${
                  isDarkMode ? 'bg-slate-900 text-slate-500 hover:text-slate-300' : 'bg-slate-50 text-slate-400 hover:text-slate-600'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-6">
              {/* Task Title */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Task Title</label>
                <input 
                  type="text"
                  placeholder="What needs to be done?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={`w-full text-lg font-medium p-4 border-none rounded-2xl focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-500 transition-colors ${
                    isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
                  }`}
                />
              </div>

              {/* Category Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Folder / Category</label>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border
                        ${category === cat 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                          : isDarkMode 
                            ? 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-300' 
                            : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-100'
                        }`}
                    >
                      <Folder size={14} />
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Priority & Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Priority</label>
                  <div className={`p-1 rounded-xl transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
                    {priorities.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPriority(p.id as any)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all
                          ${priority === p.id 
                            ? isDarkMode ? 'bg-slate-800 text-white shadow-sm' : 'bg-white text-slate-900 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-400'
                          }`}
                      >
                        <div className="flex items-center justify-center gap-1.5">
                          <div className={`w-2 h-2 rounded-full ${p.color}`}></div>
                          {p.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Due Date</label>
                  <button className={`w-full py-3 px-4 rounded-xl flex items-center justify-between text-sm font-medium border-none transition-colors ${
                    isDarkMode ? 'bg-slate-900 text-slate-300' : 'bg-slate-50 text-slate-700'
                  }`}>
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={16} className="text-indigo-400" />
                      <span>Today</span>
                    </div>
                    <ChevronDown size={14} className="text-slate-500" />
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="text"
                    placeholder="Add a location or link..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 border-none rounded-xl focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-500 text-sm transition-colors ${
                      isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              {/* Description/Details */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Details</label>
                <div className="relative">
                  <AlignLeft className="absolute left-4 top-4 text-slate-500" size={18} />
                  <textarea 
                    placeholder="Add notes or specific instructions..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={4}
                    className={`w-full pl-12 pr-4 pt-4 pb-4 border-none rounded-2xl focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-500 text-sm resize-none transition-colors ${
                      isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Tags</label>
                <div className="relative">
                  <TagIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="text"
                    placeholder="Add tags... (Enter)"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyDown={handleAddTag}
                    className={`w-full pl-12 pr-4 py-3 border-none rounded-xl focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-500 text-sm transition-colors ${
                      isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
                    }`}
                  />
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {tags.map((tag) => (
                      <span 
                        key={tag} 
                        className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 group transition-colors ${
                          isDarkMode ? 'bg-indigo-900/30 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
                        }`}
                      >
                        #{tag}
                        <button onClick={() => removeTag(tag)} className="hover:text-indigo-300 transition-colors">
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Advanced Options (Mock) */}
              <button className={`flex items-center gap-2 transition-colors py-2 group ${
                isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'
              }`}>
                <AlertCircle size={16} className="group-hover:text-indigo-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Show more options</span>
              </button>
            </div>

            {/* Action Bar */}
            <div className={`absolute bottom-0 left-0 right-0 p-6 pt-10 ${
              isDarkMode 
                ? 'bg-gradient-to-t from-slate-950 via-slate-950 to-transparent' 
                : 'bg-gradient-to-t from-white via-white to-transparent'
            }`}>
              <button 
                onClick={handleSave}
                disabled={!title.trim()}
                className={`w-full py-4 rounded-2xl font-bold text-base shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all font-sans ${
                  isDarkMode ? 'bg-indigo-600 shadow-indigo-900/40 text-white' : 'bg-indigo-600 shadow-indigo-200 text-white'
                }`}
              >
                Create Task
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

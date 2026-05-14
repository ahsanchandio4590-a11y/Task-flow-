import { useState, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Tag as TagIcon, 
  Palette, 
  AlignLeft,
  Check,
  Type
} from 'lucide-react';

interface NoteCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode?: boolean;
  onSave?: (data: {
    title: string;
    content: string;
    color: string;
    tags: string[];
  }) => void;
}

export default function NoteCreator({ isOpen, onClose, onSave, isDarkMode }: NoteCreatorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedColor, setSelectedColor] = useState('bg-white');
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');

  const handleSave = () => {
    if (!title.trim() && !content.trim()) return;
    onSave?.({
      title,
      content,
      color: selectedColor,
      tags
    });
    // Reset state
    setTitle('');
    setContent('');
    setSelectedColor(isDarkMode ? 'bg-slate-900' : 'bg-white');
    setTags([]);
  };

  const colors = isDarkMode ? [
    { name: 'Dark', class: 'bg-slate-900' },
    { name: 'Indigo', class: 'bg-indigo-950' },
    { name: 'Emerald', class: 'bg-emerald-950' },
    { name: 'Rose', class: 'bg-rose-950' },
    { name: 'Amber', class: 'bg-amber-950' },
    { name: 'Purple', class: 'bg-purple-950' },
  ] : [
    { name: 'White', class: 'bg-white' },
    { name: 'Amber', class: 'bg-amber-50' },
    { name: 'Sky', class: 'bg-sky-50' },
    { name: 'Emerald', class: 'bg-emerald-50' },
    { name: 'Rose', class: 'bg-rose-50' },
    { name: 'Indigo', class: 'bg-indigo-50' },
    { name: 'Purple', class: 'bg-purple-50' },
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
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
          />

          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] shadow-2xl z-[70] flex flex-col h-[85vh] ${selectedColor} transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
          >
            <div className={`flex justify-center pt-3 pb-2 ${isDarkMode ? 'text-slate-700' : 'text-slate-200'}`}>
              <div className="w-12 h-1.5 bg-current opacity-20 rounded-full"></div>
            </div>

            <div className="flex justify-between items-center px-6 py-4">
              <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>New Note</h2>
              <button 
                onClick={onClose}
                className={`p-2 rounded-full transition-colors ${
                  isDarkMode ? 'bg-white/10 text-slate-400 hover:text-white' : 'bg-slate-900/5 text-slate-400 hover:text-slate-600'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-6">
              {/* Note Title */}
              <input 
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full text-2xl font-bold bg-transparent border-none focus:ring-0 p-0 transition-colors ${
                  isDarkMode ? 'text-white placeholder:text-slate-600' : 'text-slate-900 placeholder:text-slate-300'
                }`}
              />

              {/* Note Content */}
              <div className="flex gap-2">
                <AlignLeft className={`shrink-0 mt-1 transition-colors ${isDarkMode ? 'text-slate-600' : 'text-slate-300'}`} size={20} />
                <textarea 
                  placeholder="Start typing..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={10}
                  className={`w-full bg-transparent border-none focus:ring-0 text-base resize-none p-0 leading-relaxed transition-colors ${
                    isDarkMode ? 'text-slate-300 placeholder:text-slate-600' : 'text-slate-700 placeholder:text-slate-300'
                  }`}
                />
              </div>

              {/* Tags Section */}
              <div className="space-y-3">
                <div className={`flex items-center gap-2 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <TagIcon size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span 
                      key={tag} 
                      className={`backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 border transition-colors ${
                        isDarkMode ? 'bg-white/5 border-white/5 text-slate-300' : 'bg-white/50 border-slate-200/50 text-slate-700'
                      }`}
                    >
                      #{tag}
                      <button onClick={() => removeTag(tag)} className={`${isDarkMode ? 'text-slate-500 hover:text-slate-400' : 'text-slate-400 hover:text-slate-600'}`}>
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                  <input 
                    type="text"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder="add tag..."
                    className={`bg-transparent border-none focus:ring-0 text-sm w-24 p-0 transition-colors ${
                      isDarkMode ? 'text-white placeholder:text-slate-600' : 'text-slate-900 placeholder:text-slate-300'
                    }`}
                  />
                </div>
              </div>

              {/* Customization Toolbar */}
              <div className={`space-y-4 pt-4 border-t transition-colors ${isDarkMode ? 'border-white/5' : 'border-slate-900/5'}`}>
                <div className={`flex items-center gap-2 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <Palette size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Appearance</span>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {colors.map((color) => (
                    <button
                      key={color.class}
                      onClick={() => setSelectedColor(color.class)}
                      className={`w-10 h-10 rounded-full shrink-0 border-2 transition-all ${color.class} ${selectedColor === color.class ? 'border-indigo-500 scale-110 shadow-md' : isDarkMode ? 'border-white/5 hover:border-white/10' : 'border-slate-100 hover:border-slate-200'}`}
                    >
                      {selectedColor === color.class && <Check size={16} className="mx-auto text-indigo-500 font-bold" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className={`flex items-center gap-2 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <Type size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Formatting</span>
                </div>
                <div className="flex gap-2">
                   {['B', 'I', 'U', 'S'].map(style => (
                     <button key={style} className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${
                       isDarkMode 
                        ? 'bg-white/5 border border-white/5 text-slate-400 hover:bg-white/10 hover:text-white' 
                        : 'bg-white/50 border border-slate-200/50 text-slate-600 hover:bg-white'
                     }`}>
                       {style}
                     </button>
                   ))}
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className={`absolute bottom-0 left-0 right-0 p-6 pt-10 bg-gradient-to-t to-transparent ${
              isDarkMode ? 'from-slate-950/80' : 'from-current/20'
            }`}>
               <button 
                onClick={handleSave}
                disabled={!title.trim() && !content.trim()}
                className={`w-full py-4 rounded-2xl font-bold text-base shadow-xl active:scale-95 disabled:opacity-30 disabled:active:scale-100 transition-all font-sans ${
                  isDarkMode ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
                }`}
              >
                Save Note
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

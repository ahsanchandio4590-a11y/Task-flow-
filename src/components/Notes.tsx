import { 
  Search, 
  Grid2X2, 
  List, 
  Plus,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { Note } from '../types';

export default function Notes({ 
  notes, 
  onOpenCreator,
  isDarkMode
}: { 
  notes: Note[], 
  onOpenCreator?: () => void,
  isDarkMode?: boolean
}) {
  return (
    <div className="space-y-6 py-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search notes..."
          className={`w-full border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 transition-colors ${
            isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'
          }`}
        />
      </div>

      <div className="flex justify-between items-center">
        <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Recent Notes</h2>
        <div className="flex gap-2">
          <button className={`p-2 transition-colors ${isDarkMode ? 'text-slate-500 hover:text-indigo-400' : 'text-slate-400 hover:text-indigo-600'}`}>
            <Grid2X2 size={20} />
          </button>
          <button className={`p-2 transition-colors ${isDarkMode ? 'text-slate-500 hover:text-indigo-400' : 'text-slate-400 hover:text-indigo-600'}`}>
            <List size={20} />
          </button>
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-2 gap-3">
        {notes.map((note, i) => (
          <div key={i} className={`rounded-2xl p-4 shadow-sm border ${
            isDarkMode ? 'border-slate-800' : 'border-slate-100'
          } ${isDarkMode ? 'bg-slate-900/50' : note.color} h-40 flex flex-col justify-between hover:scale-[1.02] transition-transform cursor-pointer overflow-hidden relative`}>
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className={`font-bold text-sm line-clamp-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{note.title}</h3>
                <MoreVertical size={14} className="text-slate-400" />
              </div>
              <p className={`text-xs line-clamp-4 leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {note.content}
              </p>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <Calendar size={10} className="text-slate-500" />
              <span className="text-[10px] text-slate-500 font-medium">{note.date}</span>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={onOpenCreator}
        className={`w-full card border-dashed border-2 flex items-center justify-center gap-2 py-4 transition-all font-sans ${
          isDarkMode 
            ? 'border-slate-800 text-slate-500 hover:border-indigo-800 hover:text-indigo-600' 
            : 'border-slate-200 text-slate-400 hover:border-indigo-300 hover:text-indigo-400'
        }`}
      >
        <Plus size={20} />
        <span className="font-medium">Add New Note</span>
      </button>
    </div>
  );
}

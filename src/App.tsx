/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  StickyNote, 
  Settings as SettingsIcon,
  Plus,
  Calendar as CalendarIcon,
  Timer
} from 'lucide-react';
import { Task, Note } from './types';
import Dashboard from './components/Dashboard';
import Notes from './components/Notes';
import Settings from './components/Settings';
import Calendar from './components/Calendar';
import TaskCreator from './components/TaskCreator';
import NoteCreator from './components/NoteCreator';
import FocusTimer from './components/FocusTimer';
import AIAssistant from './components/AIAssistant';

type View = 'dashboard' | 'notes' | 'calendar' | 'focus' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isTaskCreatorOpen, setIsTaskCreatorOpen] = useState(false);
  const [isNoteCreatorOpen, setIsNoteCreatorOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Global State
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Morning workout', category: 'Health', time: '08:00 AM', completed: true },
    { id: 2, title: 'Review project proposal', category: 'Work', time: '10:30 AM', completed: false },
    { id: 3, title: 'Buy groceries', category: 'Personal', time: '05:00 PM', completed: false },
  ]);

  const [notes, setNotes] = useState<Note[]>([
    { id: 1, title: 'Project Vision', content: 'Building a tasks app that users actually love to use...', date: '2 hours ago', color: 'bg-amber-50' },
    { id: 2, title: 'Shopping List', content: 'Milk, Eggs, Bread, Avocados, Coffee beans...', date: 'Yesterday', color: 'bg-sky-50' },
  ]);

  const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now(),
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const addNote = (note: Omit<Note, 'id' | 'date'>) => {
    const newNote: Note = {
      ...note,
      id: Date.now(),
      date: 'Just now'
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            tasks={tasks}
            onToggleTask={toggleTask}
            onOpenAI={() => setIsAIAssistantOpen(true)} 
            onAddTask={() => setIsTaskCreatorOpen(true)}
            onViewCategories={() => setCurrentView('notes')} 
            isDarkMode={isDarkMode}
          />
        );
      case 'notes':
        return <Notes notes={notes} onOpenCreator={() => setIsNoteCreatorOpen(true)} isDarkMode={isDarkMode} />;
      case 'calendar':
        return <Calendar onAddEvent={() => setIsTaskCreatorOpen(true)} isDarkMode={isDarkMode} />;
      case 'focus':
        return <FocusTimer isDarkMode={isDarkMode} />;
      case 'settings':
        return (
          <Settings 
            isDarkMode={isDarkMode} 
            setIsDarkMode={setIsDarkMode} 
            profileImage={profileImage}
            onProfileImageChange={setProfileImage}
          />
        );
      default:
        return <Dashboard tasks={tasks} onToggleTask={toggleTask} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <div className={`mobile-container overflow-hidden transition-colors duration-500 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-center">
        <div>
          <h1 className={`text-2xl font-bold tracking-tight transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>TaskFlow</h1>
          <p className={`text-sm transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Manage your day</p>
        </div>
        <button 
          onClick={() => setIsTaskCreatorOpen(true)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all font-bold ${
            isDarkMode ? 'bg-slate-800 text-indigo-400 hover:bg-slate-700' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
          } active:scale-90`}
        >
          <Plus size={24} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Task Creator Modal */}
      <TaskCreator 
        isOpen={isTaskCreatorOpen} 
        onClose={() => setIsTaskCreatorOpen(false)} 
        isDarkMode={isDarkMode}
        onSave={(data) => {
          addTask(data);
          setIsTaskCreatorOpen(false);
        }}
      />

      {/* AI Assistant Modal */}
      <AIAssistant 
        isOpen={isAIAssistantOpen} 
        onClose={() => setIsAIAssistantOpen(false)} 
        isDarkMode={isDarkMode}
        onActionEdit={(type) => {
          setIsAIAssistantOpen(false);
          if (type === 'task') setIsTaskCreatorOpen(true);
          if (type === 'note') setIsNoteCreatorOpen(true);
          if (type === 'event') setIsTaskCreatorOpen(true);
        }}
        onConfirmSave={(type, data) => {
          if (type === 'task' || type === 'event') {
            addTask({
              title: data.title,
              category: data.category || 'Personal',
              time: data.time || '12:00 PM',
              details: data.details,
              location: data.location,
              tags: data.tags
            });
          } else if (type === 'note') {
            addNote({
              title: data.title,
              content: data.content,
              color: data.color || 'bg-white'
            });
          }
        }}
      />

      {/* Note Creator Modal */}
      <NoteCreator 
        isOpen={isNoteCreatorOpen} 
        onClose={() => setIsNoteCreatorOpen(false)} 
        isDarkMode={isDarkMode}
        onSave={(data) => {
          addNote(data);
          setIsNoteCreatorOpen(false);
        }}
      />

      {/* Bottom Navbar */}
      <nav className={`nav-bottom transition-colors duration-500 ${isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/80 border-slate-100'}`}>
        <button 
          onClick={() => setCurrentView('dashboard')}
          className={`nav-item ${currentView === 'dashboard' ? 'nav-item-active' : isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'nav-item-inactive'}`}
        >
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
        </button>
        
        <button 
          onClick={() => setCurrentView('notes')}
          className={`nav-item ${currentView === 'notes' ? 'nav-item-active' : isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'nav-item-inactive'}`}
        >
          <StickyNote size={24} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Notes</span>
        </button>

        <button 
          onClick={() => setCurrentView('calendar')}
          className={`nav-item ${currentView === 'calendar' ? 'nav-item-active' : isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'nav-item-inactive'}`}
        >
          <CalendarIcon size={24} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Calendar</span>
        </button>

        <button 
          onClick={() => setCurrentView('focus')}
          className={`nav-item ${currentView === 'focus' ? 'nav-item-active' : isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'nav-item-inactive'}`}
        >
          <Timer size={24} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Focus</span>
        </button>

        <button 
          onClick={() => setCurrentView('settings')}
          className={`nav-item ${currentView === 'settings' ? 'nav-item-active' : isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'nav-item-inactive'}`}
        >
          <SettingsIcon size={24} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Settings</span>
        </button>
      </nav>
    </div>
  );
}

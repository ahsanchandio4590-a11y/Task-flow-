import { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MapPin, 
  MoreHorizontal 
} from 'lucide-react';

export default function Calendar({ 
  onAddEvent,
  isDarkMode
}: { 
  onAddEvent?: () => void,
  isDarkMode?: boolean
}) {
  const [selectedDate, setSelectedDate] = useState(14);
  
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  // Generating a simple calendar view for May 2026
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);
  const startOffset = 5; // May 2026 starts on Friday (5 if Sunday is 0)

  const events = [
    { 
      id: 1, 
      time: '09:00 AM', 
      title: 'Design Sync', 
      location: 'Zoom', 
      type: 'Meeting',
      color: 'bg-indigo-500'
    },
    { 
      id: 2, 
      time: '12:30 PM', 
      title: 'Lunch with Team', 
      location: 'The Garden Café', 
      type: 'Social',
      color: 'bg-emerald-500'
    },
    { 
      id: 3, 
      time: '03:00 PM', 
      title: 'Workout Session', 
      location: 'Iron Gym', 
      type: 'Health',
      color: 'bg-rose-500'
    },
    { 
      id: 4, 
      time: '06:00 PM', 
      title: 'Grocery Shopping', 
      location: 'Whole Foods', 
      type: 'Personal',
      color: 'bg-amber-500'
    },
  ];

  return (
    <div className="space-y-8 py-4">
      {/* Month Selector */}
      <div className="flex justify-between items-center px-1">
        <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>May 2026</h2>
        <div className="flex gap-1">
          <button className={`p-2 transition-colors ${isDarkMode ? 'text-slate-500 hover:text-indigo-400' : 'text-slate-400 hover:text-indigo-600'}`}>
            <ChevronLeft size={20} />
          </button>
          <button className={`p-2 transition-colors ${isDarkMode ? 'text-slate-500 hover:text-indigo-400' : 'text-slate-400 hover:text-indigo-600'}`}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Date Grid */}
      <div className={`card p-4 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white'}`}>
        <div className="grid grid-cols-7 gap-1 text-center mb-4">
          {days.map((day, i) => (
            <span key={i} className="text-xs font-bold text-slate-400 uppercase">{day}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {/* Empty spaces for offset */}
          {Array.from({ length: startOffset }).map((_, i) => (
            <div key={`offset-${i}`} className="h-10"></div>
          ))}
          {dates.map((date) => (
            <button
              key={date}
              onClick={() => setSelectedDate(date)}
              className={`h-10 flex items-center justify-center rounded-xl text-sm font-semibold transition-all
                ${selectedDate === date 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : isDarkMode 
                    ? 'text-slate-400 hover:bg-slate-800' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
            >
              {date}
            </button>
          ))}
        </div>
      </div>

      {/* Events Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Events</h3>
          <span className="text-xs font-medium text-slate-500 tabular-nums">Thursday, 14 May</span>
        </div>

        <div className="space-y-3">
          {events.map((event) => (
            <div key={event.id} className={`card relative overflow-hidden group transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white hover:border-slate-200'
            }`}>
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${event.color}`}></div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {event.type}
                  </span>
                  <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{event.title}</h4>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock size={12} />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <MapPin size={12} />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-indigo-400 transition-colors">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add Floating Action (Visual Placeholder) */}
      <div className="pb-4">
        <button 
          onClick={onAddEvent}
          className={`w-full py-4 rounded-2xl font-bold text-sm shadow-lg active:scale-95 transition-all ${
            isDarkMode ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          Create New Event
        </button>
      </div>
    </div>
  );
}

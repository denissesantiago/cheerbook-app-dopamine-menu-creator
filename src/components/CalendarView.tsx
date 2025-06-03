
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');

  const scheduledActivities = [
    { id: 1, name: 'Morning Yoga', time: '7:00 AM', date: '2024-06-05', color: 'bg-emerald-200 text-emerald-800' },
    { id: 2, name: 'Gratitude Journal', time: '9:00 AM', date: '2024-06-05', color: 'bg-purple-200 text-purple-800' },
    { id: 3, name: 'Creative Writing', time: '2:00 PM', date: '2024-06-05', color: 'bg-orange-200 text-orange-800' },
    { id: 4, name: 'Nature Walk', time: '6:00 PM', date: '2024-06-06', color: 'bg-emerald-200 text-emerald-800' },
    { id: 5, name: 'Meditation', time: '8:00 AM', date: '2024-06-07', color: 'bg-purple-200 text-purple-800' },
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getActivitiesForDate = (date: string) => {
    return scheduledActivities.filter(activity => activity.date === date);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Calendar</h2>
          <p className="text-gray-600">Your wellness schedule</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                view === 'month' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                view === 'week' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Week
            </button>
          </div>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm">
        <button
          onClick={() => navigateMonth('prev')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        
        <h3 className="text-lg font-semibold text-gray-800">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronRight size={20} className="text-gray-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Day Headers */}
        <div className="grid grid-cols-7 bg-gray-50">
          {dayNames.map((day) => (
            <div key={day} className="p-3 text-center text-sm font-medium text-gray-600">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {getDaysInMonth(currentDate).map((day, index) => {
            if (day === null) {
              return <div key={index} className="aspect-square border-b border-r border-gray-100"></div>;
            }

            const dateString = formatDate(currentDate.getFullYear(), currentDate.getMonth(), day);
            const dayActivities = getActivitiesForDate(dateString);
            const isToday = dateString === new Date().toISOString().split('T')[0];

            return (
              <div key={day} className="aspect-square border-b border-r border-gray-100 p-2 hover:bg-gray-50">
                <div className={`text-sm font-medium mb-1 ${isToday ? 'text-emerald-600' : 'text-gray-700'}`}>
                  {day}
                </div>
                <div className="space-y-1">
                  {dayActivities.slice(0, 2).map((activity) => (
                    <div
                      key={activity.id}
                      className={`text-xs px-2 py-1 rounded-md truncate ${activity.color}`}
                    >
                      {activity.name}
                    </div>
                  ))}
                  {dayActivities.length > 2 && (
                    <div className="text-xs text-gray-500">
                      +{dayActivities.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Add Button */}
      <div className="fixed bottom-24 right-6">
        <button className="bg-gradient-to-r from-emerald-500 to-orange-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
          <Plus size={24} />
        </button>
      </div>
    </div>
  );
};

export default CalendarView;

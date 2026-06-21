
import { useState } from 'react';
import { Calendar, Home, BookOpen, TrendingUp, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import DashboardView from '@/components/DashboardView';
import ActivityLibrary from '@/components/ActivityLibrary';
import CalendarView from '@/components/CalendarView';
import ProgressView from '@/components/ProgressView';
import FriendsView from '@/components/FriendsView';

const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Menu', icon: Home, component: DashboardView },
    { id: 'library', label: 'Library', icon: BookOpen, component: ActivityLibrary },
    { id: 'calendar', label: 'Calendar', icon: Calendar, component: CalendarView },
    { id: 'progress', label: 'Progress', icon: TrendingUp, component: ProgressView },
    { id: 'friends', label: 'Friends', icon: Users, component: FriendsView },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || DashboardView;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-orange-50 to-purple-50">
      <div className="flex flex-col h-screen">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-emerald-800">Cheerbook</h1>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-orange-400 rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden">
          <ActiveComponent />
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-white/90 backdrop-blur-sm border-t border-emerald-100 px-6 py-4">
          <div className="flex justify-around items-center">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex flex-col items-center space-y-1 px-3 py-2 rounded-xl transition-all duration-200",
                    activeTab === tab.id
                      ? "bg-emerald-100 text-emerald-700"
                      : "text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                  )}
                >
                  <Icon size={20} />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Index;

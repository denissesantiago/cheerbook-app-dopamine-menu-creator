import { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import ActivityPill from './ActivityPill';
import QuickScheduler from './QuickScheduler';
import type { Activity, ActivityCategory } from '@/lib/types';

type MenuCategory = ActivityCategory & { subtitle: string; activities: Activity[] };

const DashboardView = () => {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | undefined>();

  const menuCategories: MenuCategory[] = [
    {
      id: 'appetizers',
      title: 'Appetizers',
      subtitle: 'Quick mood boosters',
      color: 'from-emerald-400 to-emerald-500',
      activities: [
        { id: 1, name: '5-Min Dance Break', duration: '5 min', icon: '💃', description: 'Shake off the cobwebs and get your body grooving.', energyLevel: 'high' },
        { id: 2, name: 'Gratitude Moment', duration: '3 min', icon: '🙏', description: 'Pause and name three things making today good.', energyLevel: 'low' },
        { id: 3, name: 'Deep Breathing', duration: '4 min', icon: '🫧', description: "Let's reset! Inhale and exhale, zen mode.", energyLevel: 'low' },
      ]
    },
    {
      id: 'mains',
      title: 'Main Courses',
      subtitle: 'Substantial wellness',
      color: 'from-orange-400 to-orange-500',
      activities: [
        { id: 4, name: 'Morning Workout', duration: '30 min', icon: '🏃‍♀️', description: 'Get the blood pumping before the day gets loud.', energyLevel: 'high' },
        { id: 5, name: 'Creative Writing', duration: '45 min', icon: '✍️', description: 'Let your thoughts spill onto the page, no filter needed.', energyLevel: 'medium' },
        { id: 6, name: 'Nature Walk', duration: '25 min', icon: '🌳', description: 'Trade screens for trees and fresh air.', energyLevel: 'medium' },
      ]
    },
    {
      id: 'sides',
      title: 'Sides',
      subtitle: 'Gentle companions',
      color: 'from-purple-400 to-purple-500',
      activities: [
        { id: 7, name: 'Tea Meditation', duration: '15 min', icon: '🍵', description: 'Sip slowly and let the steam carry your stress away.', energyLevel: 'low' },
        { id: 8, name: 'Stretch Session', duration: '12 min', icon: '🧘‍♀️', description: 'Loosen up tight muscles and breathe into the stretch.', energyLevel: 'medium' },
        { id: 9, name: 'Call a Friend', duration: '20 min', icon: '📞', description: 'A quick hello can turn your whole day around.', energyLevel: 'low' },
      ]
    },
    {
      id: 'specials',
      title: 'Daily Specials',
      subtitle: 'Curated for today',
      color: 'from-pink-400 to-pink-500',
      activities: [
        { id: 10, name: 'Sunrise Viewing', duration: '15 min', icon: '🌅', description: "Watch the sky do its quiet morning magic.", energyLevel: 'low' },
        { id: 11, name: 'Plant Care', duration: '10 min', icon: '🪴', description: 'Give your leafy friends some love and water.', energyLevel: 'low' },
        { id: 12, name: 'Cold Shower', duration: '5 min', icon: '🚿', description: 'Brace yourself for an instant jolt of alertness.', energyLevel: 'high' },
      ]
    }
  ];

  const handleActivityClick = (activity: Activity) => {
    setSelectedActivity(activity);
    setShowScheduler(true);
  };

  const handleCloseScheduler = () => {
    setShowScheduler(false);
    setSelectedActivity(undefined);
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {/* Welcome Section */}
      <div className="text-center py-6">
        <div className="inline-flex items-center space-x-2 mb-3">
          <Sparkles className="text-yellow-500" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">Your Dopamine Menu</h2>
          <Sparkles className="text-yellow-500" size={24} />
        </div>
        <p className="text-gray-600">Choose your perfect mood-boosting experience</p>
      </div>

      {/* Quick Add Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setShowScheduler(true)}
          className="inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          <Plus size={20} />
          <span>Schedule Activity</span>
        </button>
      </div>

      {/* Menu Categories */}
      <div className="space-y-8">
        {menuCategories.map((category) => (
          <div key={category.id} className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className={`w-4 h-8 bg-gradient-to-b ${category.color} rounded-full`}></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{category.title}</h3>
                <p className="text-sm text-gray-500">{category.subtitle}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {category.activities.map((activity) => (
                <ActivityPill
                  key={activity.id}
                  activity={activity}
                  category={category}
                  onClick={() => handleActivityClick(activity)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Scheduler Modal */}
      {showScheduler && (
        <QuickScheduler 
          selectedActivity={selectedActivity}
          onClose={handleCloseScheduler} 
        />
      )}
    </div>
  );
};

export default DashboardView;

import { useState } from 'react';
import { Search } from 'lucide-react';
import ActivityPill from './ActivityPill';
import QuickScheduler from './QuickScheduler';
import type { Activity as BaseActivity } from '@/lib/types';

type Activity = BaseActivity & { category: string };

const ActivityLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | undefined>();

  const categories = [
    { id: 'all', name: 'All Activities', count: 24 },
    { id: 'movement', name: 'Movement', count: 8 },
    { id: 'mindfulness', name: 'Mindfulness', count: 6 },
    { id: 'creativity', name: 'Creativity', count: 5 },
    { id: 'social', name: 'Social', count: 5 },
  ];

  const activities: Activity[] = [
    { id: 1, name: '5-Min Dance Break', duration: '5 min', icon: '💃', category: 'movement', description: 'Shake off the cobwebs and get your body grooving.', energyLevel: 'high' },
    { id: 2, name: 'Gratitude Journaling', duration: '10 min', icon: '📝', category: 'mindfulness', description: 'Jot down what made you smile today.', energyLevel: 'low' },
    { id: 3, name: 'Sketch Session', duration: '20 min', icon: '🎨', category: 'creativity', description: 'Doodle, shade, repeat — no talent required.', energyLevel: 'medium' },
    { id: 4, name: 'Call a Friend', duration: '15 min', icon: '📞', category: 'social', description: 'A quick hello can turn your whole day around.', energyLevel: 'low' },
    { id: 5, name: 'Yoga Flow', duration: '30 min', icon: '🧘‍♀️', category: 'movement', description: 'Move through poses that stretch body and mind.', energyLevel: 'medium' },
    { id: 6, name: 'Meditation', duration: '15 min', icon: '🫧', category: 'mindfulness', description: 'Sit quietly and just notice your breath.', energyLevel: 'low' },
    { id: 7, name: 'Poetry Writing', duration: '25 min', icon: '✍️', category: 'creativity', description: 'Turn stray thoughts into a few rhyming lines.', energyLevel: 'medium' },
    { id: 8, name: 'Video Call Family', duration: '30 min', icon: '💕', category: 'social', description: 'See their faces, hear their laughs, feel less far away.', energyLevel: 'low' },
    { id: 9, name: 'Walking', duration: '20 min', icon: '🚶‍♀️', category: 'movement', description: 'One foot after the other, clear your head.', energyLevel: 'medium' },
    { id: 10, name: 'Breathing Exercise', duration: '8 min', icon: '🌬️', category: 'mindfulness', description: 'Four counts in, four counts out. Find your calm.', energyLevel: 'low' },
    { id: 11, name: 'Music Creation', duration: '40 min', icon: '🎵', category: 'creativity', description: 'Hum, strum, or tap out a brand-new tune.', energyLevel: 'medium' },
    { id: 12, name: 'Coffee Date', duration: '60 min', icon: '☕', category: 'social', description: 'Catch up over something warm and caffeinated.', energyLevel: 'low' },
  ];

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryColor = {
    movement: 'from-emerald-400 to-emerald-500',
    mindfulness: 'from-purple-400 to-purple-500',
    creativity: 'from-orange-400 to-orange-500',
    social: 'from-pink-400 to-pink-500',
  };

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
      {/* Header */}
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Activity Library</h2>
        <p className="text-gray-600">Discover your perfect wellness activities</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search activities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>

      {/* Category Filter */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full border transition-all ${
              selectedCategory === category.id
                ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-200'
            }`}
          >
            {category.name} ({category.count})
          </button>
        ))}
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredActivities.map((activity) => (
          <ActivityPill
            key={activity.id}
            activity={activity}
            category={{
              id: activity.category,
              title: activity.category,
              color: categoryColor[activity.category as keyof typeof categoryColor] || 'from-gray-400 to-gray-500'
            }}
            onClick={() => handleActivityClick(activity)}
          />
        ))}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">🔍</div>
          <p className="text-gray-500">No activities found matching your search.</p>
        </div>
      )}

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

export default ActivityLibrary;

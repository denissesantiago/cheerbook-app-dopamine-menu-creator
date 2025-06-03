
import { Trophy, Target, Flame, Calendar as CalendarIcon } from 'lucide-react';

const ProgressView = () => {
  const stats = [
    { label: 'Activities Completed', value: '47', icon: Trophy, color: 'text-yellow-600 bg-yellow-100' },
    { label: 'Current Streak', value: '12', icon: Flame, color: 'text-orange-600 bg-orange-100' },
    { label: 'This Week', value: '8', icon: Target, color: 'text-emerald-600 bg-emerald-100' },
    { label: 'Total Days Active', value: '28', icon: CalendarIcon, color: 'text-purple-600 bg-purple-100' },
  ];

  const recentActivities = [
    { id: 1, name: 'Morning Yoga', completedAt: '2 hours ago', category: 'Movement', mood: '😊' },
    { id: 2, name: 'Gratitude Journal', completedAt: '5 hours ago', category: 'Mindfulness', mood: '🙏' },
    { id: 3, name: 'Nature Walk', completedAt: 'Yesterday', category: 'Movement', mood: '🌟' },
    { id: 4, name: 'Creative Writing', completedAt: 'Yesterday', category: 'Creativity', mood: '✨' },
    { id: 5, name: 'Call a Friend', completedAt: '2 days ago', category: 'Social', mood: '💕' },
  ];

  const achievements = [
    { id: 1, title: 'Early Bird', description: 'Complete 5 morning activities', icon: '🌅', unlocked: true },
    { id: 2, title: 'Streak Master', description: 'Maintain a 7-day streak', icon: '🔥', unlocked: true },
    { id: 3, title: 'Wellness Explorer', description: 'Try activities from all categories', icon: '🗺️', unlocked: false },
    { id: 4, title: 'Consistency Champion', description: 'Complete 50 activities', icon: '👑', unlocked: false },
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Progress</h2>
        <p className="text-gray-600">Celebrating your wellness journey</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className={`inline-flex p-3 rounded-xl mb-3 ${stat.color}`}>
                <Icon size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Recent Activities</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{activity.mood}</div>
                  <div>
                    <div className="font-medium text-gray-800">{activity.name}</div>
                    <div className="text-sm text-gray-500">{activity.category} • {activity.completedAt}</div>
                  </div>
                </div>
                <div className="text-emerald-600">✓</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Achievements</h3>
        </div>
        <div className="p-6 space-y-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`flex items-center space-x-4 p-4 rounded-xl border-2 ${
                achievement.unlocked 
                  ? 'border-emerald-200 bg-emerald-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className={`text-2xl ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                {achievement.icon}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${achievement.unlocked ? 'text-emerald-800' : 'text-gray-600'}`}>
                  {achievement.title}
                </div>
                <div className="text-sm text-gray-500">{achievement.description}</div>
              </div>
              {achievement.unlocked && (
                <div className="text-emerald-600">✓</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="bg-gradient-to-r from-emerald-100 to-orange-100 rounded-2xl p-6 text-center">
        <div className="text-lg font-medium text-gray-800 mb-2">
          "Small steps every day lead to big changes over time."
        </div>
        <div className="text-sm text-gray-600">Keep going! You're doing amazing. ✨</div>
      </div>
    </div>
  );
};

export default ProgressView;

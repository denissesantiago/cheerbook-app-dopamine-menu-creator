import { useState } from 'react';
import { Users, Share2, Heart, Plus } from 'lucide-react';
import ActivityPill from './ActivityPill';
import { toast } from '@/hooks/use-toast';
import type { Activity, ActivityCategory } from '@/lib/types';

interface Friend {
  name: string;
  initials: string;
  gradient: string;
  doing: string;
  time: string;
}

const friends: Friend[] = [
  { name: 'Mia', initials: 'M', gradient: 'from-sky-400 to-blue-500', doing: '💃 5-Min Dance Break', time: '2m ago' },
  { name: 'Jordan', initials: 'J', gradient: 'from-purple-400 to-pink-500', doing: '🧘‍♀️ Stretch Session', time: '15m ago' },
  { name: 'Sam', initials: 'S', gradient: 'from-amber-400 to-orange-500', doing: '✍️ Creative Writing', time: '1h ago' },
  { name: 'Ava', initials: 'A', gradient: 'from-emerald-400 to-teal-500', doing: '🍵 Tea Meditation', time: '3h ago' },
];

interface SquadCapsule {
  activity: Activity;
  addedBy: string;
  category: ActivityCategory;
}

const squadCapsules: SquadCapsule[] = [
  {
    activity: { id: 101, name: 'Sunrise Viewing', duration: '15 min', icon: '🌅', description: 'Watch the sky do its quiet morning magic.', energyLevel: 'low' },
    addedBy: 'Mia',
    category: { id: 'specials', title: 'Daily Specials', color: 'from-pink-400 to-pink-500' },
  },
  {
    activity: { id: 102, name: 'Call a Friend', duration: '20 min', icon: '📞', description: 'A quick hello can turn your whole day around.', energyLevel: 'low' },
    addedBy: 'Jordan',
    category: { id: 'sides', title: 'Sides', color: 'from-purple-400 to-purple-500' },
  },
  {
    activity: { id: 103, name: 'Sketch Session', duration: '20 min', icon: '🎨', description: 'Doodle, shade, repeat — no talent required.', energyLevel: 'medium' },
    addedBy: 'Sam',
    category: { id: 'creativity', title: 'Creativity', color: 'from-orange-400 to-orange-500' },
  },
];

interface FriendAvatarProps {
  initials: string;
  gradient: string;
  size?: number;
  ringed?: boolean;
}

const FriendAvatar = ({ initials, gradient, size = 40, ringed }: FriendAvatarProps) => (
  <div
    className={`flex items-center justify-center flex-shrink-0 rounded-full bg-gradient-to-br ${gradient} text-white font-bold ${ringed ? 'ring-2 ring-white' : ''}`}
    style={{ width: size, height: size, fontSize: size * 0.36 }}
  >
    {initials}
  </div>
);

const FriendActivityRow = ({ name, initials, gradient, doing, time }: Friend) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex items-center space-x-3 py-2">
      <FriendAvatar initials={initials} gradient={gradient} />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-800">{name}</p>
        <p className="text-sm text-gray-600">is doing {doing}</p>
        <p className="text-[11px] text-gray-400">{time}</p>
      </div>
      <button
        onClick={() => setLiked((v) => !v)}
        className="flex-shrink-0 p-1"
        aria-label={liked ? 'Unlike' : 'Cheer'}
      >
        <Heart size={18} className={liked ? 'text-pink-500 fill-pink-500' : 'text-gray-300'} />
      </button>
    </div>
  );
};

const FriendsView = () => {
  const handleShare = () => {
    toast({
      title: 'Progress shared!',
      description: 'Your friends can now see your streak.',
    });
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {/* Title */}
      <div className="text-center py-4">
        <div className="inline-flex items-center space-x-2 mb-2">
          <Users className="text-pink-500" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">Friends</h2>
        </div>
        <p className="text-gray-600">Cheer each other on, together.</p>
      </div>

      {/* Progress / Share card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
        <div>
          <p className="font-bold text-gray-800">🔥 5-day streak</p>
          <p className="text-sm text-gray-600">12 capsules this week</p>
        </div>
        <button
          onClick={handleShare}
          className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full font-medium transition-colors"
        >
          <Share2 size={16} />
          <span>Share with friends</span>
        </button>
      </div>

      {/* Friends' Activity */}
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Friends' Activity</h3>
          <p className="text-sm text-gray-500">See what they're up to</p>
        </div>
        <div className="divide-y divide-gray-100">
          {friends.map((friend) => (
            <FriendActivityRow key={friend.name} {...friend} />
          ))}
        </div>
      </div>

      {/* Squad Capsules */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Squad Capsules</h3>
            <p className="text-sm text-gray-500">Built together with your friends</p>
          </div>
          <div className="flex -space-x-2">
            <FriendAvatar initials="M" gradient="from-sky-400 to-blue-500" size={28} ringed />
            <FriendAvatar initials="J" gradient="from-purple-400 to-pink-500" size={28} ringed />
            <FriendAvatar initials="S" gradient="from-amber-400 to-orange-500" size={28} ringed />
          </div>
        </div>

        <div className="space-y-3">
          {squadCapsules.map(({ activity, addedBy, category }) => (
            <ActivityPill key={activity.id} activity={activity} category={category} addedBy={addedBy} />
          ))}

          <button
            type="button"
            className="w-full flex items-center justify-center space-x-2 py-5 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 hover:border-emerald-300 hover:text-emerald-600 transition-colors"
          >
            <Plus size={18} />
            <span className="text-sm font-medium">Add a capsule together</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FriendsView;

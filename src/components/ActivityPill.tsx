
import { Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Activity {
  id: number;
  name: string;
  duration: string;
  icon: string;
}

interface Category {
  id: string;
  title: string;
  color: string;
}

interface ActivityPillProps {
  activity: Activity;
  category: Category;
  isSelected?: boolean;
  onClick?: () => void;
}

const ActivityPill = ({ activity, category, isSelected, onClick }: ActivityPillProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group",
        isSelected && "ring-2 ring-emerald-300 bg-emerald-50"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="text-2xl">{activity.icon}</div>
        <div className="flex items-center space-x-1 text-gray-400">
          <Clock size={14} />
          <span className="text-xs">{activity.duration}</span>
        </div>
      </div>
      
      <h4 className="font-medium text-gray-800 mb-2 group-hover:text-emerald-700 transition-colors">
        {activity.name}
      </h4>
      
      <div className={`h-1 bg-gradient-to-r ${category.color} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`}></div>
      
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default ActivityPill;

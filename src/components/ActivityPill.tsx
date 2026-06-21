
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Activity, ActivityCategory } from '@/lib/types';
import EnergyBadge from './EnergyBadge';

interface ActivityPillProps {
  activity: Activity;
  category: ActivityCategory;
  isSelected?: boolean;
  addedBy?: string;
  onClick?: () => void;
}

const ActivityPill = ({ activity, category, isSelected, addedBy, onClick }: ActivityPillProps) => {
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

      {addedBy && <p className="text-[11px] text-gray-400 mb-1">Added by {addedBy}</p>}

      <p className="text-xs text-gray-500 line-clamp-2 mb-2">{activity.description}</p>

      <div className="mb-3">
        <EnergyBadge level={activity.energyLevel} />
      </div>

      <div className={`h-1 bg-gradient-to-r ${category.color} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`}></div>
      
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default ActivityPill;

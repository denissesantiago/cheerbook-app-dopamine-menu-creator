
import { useState } from 'react';
import { X, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import type { Activity } from '@/lib/types';
import EnergyBadge from './EnergyBadge';

interface QuickSchedulerProps {
  selectedActivity?: Activity;
  onClose: () => void;
}

const QuickScheduler = ({ selectedActivity, onClose }: QuickSchedulerProps) => {
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  const handleSchedule = () => {
    if (selectedActivity && selectedDate && selectedTime) {
      toast({
        title: "Activity Scheduled!",
        description: `${selectedActivity.name} scheduled for ${selectedDate} at ${selectedTime}`,
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-800">Schedule Activity</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          {/* Selected Activity */}
          {selectedActivity && (
            <div className="mb-6 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{selectedActivity.icon}</div>
                <div>
                  <h4 className="font-medium text-gray-800">{selectedActivity.name}</h4>
                  <p className="text-sm text-gray-600">{selectedActivity.duration}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2 mt-2">{selectedActivity.description}</p>
              <div className="mt-2">
                <EnergyBadge level={selectedActivity.energyLevel} />
              </div>
            </div>
          )}

          {/* Date Selection */}
          <div className="mb-6">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
              <Calendar size={16} />
              <span>Choose Date</span>
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Time Selection */}
          <div className="mb-6">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
              <Clock size={16} />
              <span>Choose Time</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-2 text-sm rounded-lg border transition-all ${
                    selectedTime === time
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                      : 'border-gray-200 hover:border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSchedule}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600"
              disabled={!selectedDate || !selectedTime}
            >
              Schedule
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickScheduler;

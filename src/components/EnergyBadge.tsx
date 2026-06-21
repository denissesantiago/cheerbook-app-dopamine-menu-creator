import { BatteryLow, BatteryMedium, BatteryFull } from 'lucide-react';
import type { EnergyLevel } from '@/lib/types';

const ENERGY_CONFIG: Record<EnergyLevel, { label: string; Icon: typeof BatteryLow; classes: string }> = {
  low: { label: 'Low energy', Icon: BatteryLow, classes: 'bg-sky-50 border-sky-100 text-sky-600' },
  medium: { label: 'Medium energy', Icon: BatteryMedium, classes: 'bg-amber-50 border-amber-100 text-amber-600' },
  high: { label: 'High energy', Icon: BatteryFull, classes: 'bg-rose-50 border-rose-100 text-rose-600' },
};

interface EnergyBadgeProps {
  level: EnergyLevel;
}

const EnergyBadge = ({ level }: EnergyBadgeProps) => {
  const { label, Icon, classes } = ENERGY_CONFIG[level];
  return (
    <div className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full border text-[11px] font-medium ${classes}`}>
      <Icon size={12} />
      <span>{label}</span>
    </div>
  );
};

export default EnergyBadge;

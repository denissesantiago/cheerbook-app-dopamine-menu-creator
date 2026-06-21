export type EnergyLevel = 'low' | 'medium' | 'high';

export interface Activity {
  id: number;
  name: string;
  duration: string;
  icon: string;
  description: string;
  energyLevel: EnergyLevel;
}

export interface ActivityCategory {
  id: string;
  title: string;
  color: string;
}

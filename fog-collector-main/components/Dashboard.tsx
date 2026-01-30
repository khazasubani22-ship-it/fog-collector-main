
import React from 'react';
import { DeviceStats, OperationMode } from '../types';
import { Thermometer, Droplets, Eye, Wind, Zap, Gauge, RefreshCcw, Leaf, Sun, Battery } from 'lucide-react';

interface Props {
  stats: DeviceStats;
  mode: OperationMode;
  setMode: (m: OperationMode) => void;
}

const Dashboard: React.FC<Props> = ({ stats, mode, setMode }) => {
  const cards = [
    { label: 'Fog Density', value: `${stats.fogDensity.toFixed(1)}%`, icon: Gauge, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Ambient Temp', value: `${stats.temperature.toFixed(1)}°C`, icon: Thermometer, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    { label: 'Solar Yield', value: `${stats.solarYield.toFixed(0)}W`, icon: Sun, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { label: 'Battery', value: `${stats.batteryLevel.toFixed(1)}%`, icon: Battery, color: stats.batteryLevel < 20 ? 'text-rose-500' : 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Pollution (PM2.5)', value: `${stats.pm25.toFixed(0)}`, icon: Wind, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Water Store', value: `${stats.waterStored.toFixed(2)}L`, icon: Droplets, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {cards.map((card, idx) => (
        <div key={idx} className="glass rounded-2xl p-5 flex flex-col items-center justify-center text-center space-y-3 group hover:border-emerald-500/50 transition-all duration-300">
          <div className={`p-3 rounded-xl ${card.bg}`}>
            <card.icon className={`${card.color} group-hover:scale-110 transition-transform`} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{card.label}</p>
            <p className="text-xl font-bold text-slate-100">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;

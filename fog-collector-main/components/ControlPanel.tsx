
import React, { useState, useEffect } from 'react';
import { DeviceStats, PlantRequirement } from '../types';
import { Gauge, CloudRain, Zap, TrendingUp, Sparkles, AlertCircle, Thermometer, Target, Info, Battery, Sun } from 'lucide-react';

interface Props {
  stats: DeviceStats;
  onManualClean: () => void;
  plant?: PlantRequirement;
}

const ControlPanel: React.FC<Props> = ({ stats, onManualClean, plant }) => {
  const [history, setHistory] = useState<number[]>(new Array(20).fill(80));

  useEffect(() => {
    setHistory(prev => {
      const newHistory = [...prev.slice(1), stats.batteryLevel];
      return newHistory;
    });
  }, [stats.batteryLevel]);

  const maxVal = 100;
  const minVal = 0;
  const range = 100;
  const points = history.map((val, i) => ({
    x: (i / (history.length - 1)) * 100,
    y: 100 - ((val - minVal) / range) * 100
  }));

  const pathData = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  return (
    <div className="glass rounded-3xl p-6 space-y-6 border border-white/5 shadow-2xl">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-slate-200 flex items-center gap-2 text-sm">
          <Battery size={18} className="text-emerald-400" />
          Energy Management
        </h3>
        <div className="px-2 py-1 rounded-md bg-slate-900 border border-slate-800">
           <span className="text-[9px] font-black text-slate-500 tracking-tighter uppercase">Solar Feed</span>
        </div>
      </div>

      {/* Solar Yield Indicator */}
      <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-3">
        <div className="flex justify-between items-center">
           <div className="flex items-center gap-2">
              <Sun size={14} className="text-amber-400 animate-spin-slow" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Photovoltaic Input</span>
           </div>
           <span className="text-xs font-black text-amber-400">
              {stats.solarYield.toFixed(0)} W
           </span>
        </div>
        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
          <div 
            className="h-full bg-amber-400 transition-all duration-1000" 
            style={{ width: `${(stats.solarYield / 600) * 100}%` }} 
          />
        </div>
      </div>

      {/* Adaptive Thermal Targeting Info */}
      {plant && (
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="flex justify-between items-start">
             <div className="flex items-center gap-2">
                <Target size={14} className="text-amber-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adaptive: {plant.name}</span>
             </div>
             <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${stats.isHeating ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                {stats.isHeating ? 'HEATER_ON' : 'IDLE'}
             </span>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-[10px]">
             <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase font-black">Transfer</span>
                <span className="text-amber-400 font-bold">{plant.heatTransferType}</span>
             </div>
             <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase font-black">Survival</span>
                <span className="text-rose-400 font-bold">{plant.minTemp}°C</span>
             </div>
          </div>
          <p className="text-[9px] text-slate-400 leading-tight border-t border-slate-800 pt-2 italic">
            ESP32 modulating ceramic PTC rods for {plant.heatTransferType.toLowerCase()} safety.
          </p>
        </div>
      )}

      {/* Battery State Graph */}
      <div className="space-y-3 pt-2">
        <div className="flex justify-between items-end">
          <div className="flex items-center gap-2">
            <Battery size={14} className="text-emerald-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Battery Level (%)</span>
          </div>
          <span className="text-lg font-black text-emerald-400">{stats.batteryLevel.toFixed(1)}%</span>
        </div>
        <div className="relative h-20 w-full bg-slate-950 rounded-2xl border border-slate-800 p-2 overflow-hidden shadow-inner">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
            <path d={`${pathData} L 100,100 L 0,100 Z`} fill="url(#gradient-battery)" className="transition-all duration-500" />
            <path d={pathData} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" className="transition-all duration-500" />
            <defs>
              <linearGradient id="gradient-battery" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Filter Status */}
      <div className="space-y-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className={stats.isCleaning ? 'text-purple-400 animate-spin' : 'text-emerald-400'} />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Filtration</span>
          </div>
          <span className="text-xs font-black text-emerald-400">{stats.filterHealth.toFixed(0)}%</span>
        </div>
        <button onClick={onManualClean} disabled={stats.isCleaning} className="w-full mt-2 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-slate-800 hover:bg-emerald-600 text-slate-400 hover:text-white border border-slate-700 disabled:opacity-50 transition-all">
          {stats.isCleaning ? 'PURGING...' : 'Sonic Purge'}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;

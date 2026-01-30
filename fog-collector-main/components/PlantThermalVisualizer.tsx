
import React, { useMemo } from 'react';
import { PlantRequirement, DeviceStats } from '../types';
import { Thermometer, ShieldCheck, Waves, Sun, Sprout, Zap, AlertCircle } from 'lucide-react';

interface Props {
  plant: PlantRequirement;
  stats: DeviceStats;
}

const PlantThermalVisualizer: React.FC<Props> = ({ plant, stats }) => {
  const isHeating = stats.isHeating;
  const strategy = plant.heatTransferType;

  // Animation variants
  const particles = useMemo(() => [...Array(12)].map((_, i) => ({
    id: i,
    delay: -Math.random() * 4,
    x: Math.random() * 100,
    dur: 2 + Math.random() * 2
  })), []);

  return (
    <div className="glass rounded-[3rem] p-8 border border-orange-500/10 shadow-2xl relative overflow-hidden h-[450px]">
      <style>{`
        @keyframes radiant-beam {
          0% { opacity: 0; transform: translateY(-20px) scaleX(0.8); }
          50% { opacity: 0.6; }
          100% { opacity: 0; transform: translateY(120px) scaleX(1.5); }
        }
        @keyframes convection-aura {
          0% { transform: scale(0.9) translateY(10px); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: scale(1.2) translateY(-40px); opacity: 0; }
        }
        @keyframes conduction-pulse {
          0%, 100% { filter: brightness(1) drop-shadow(0 0 2px orange); }
          50% { filter: brightness(2) drop-shadow(0 0 10px orange); }
        }
        @keyframes mineral-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        .radiant-part { animation: radiant-beam var(--dur) infinite linear; }
        .convection-part { animation: convection-aura var(--dur) infinite ease-out; }
        .soil-rod { animation: conduction-pulse 2s infinite ease-in-out; }
        .mineral-dot { animation: mineral-glow 3s infinite ease-in-out; }
      `}</style>

      {/* Header */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-orange-500/20 rounded-2xl border border-orange-500/30">
            <Thermometer className="text-orange-400" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-black text-white uppercase tracking-tight">Thermal Adaptation</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{plant.name} Protocol</p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-colors ${isHeating ? 'bg-orange-500/10 border-orange-500/30' : 'bg-slate-800 border-slate-700'}`}>
          <Zap size={12} className={isHeating ? 'text-orange-400 animate-pulse' : 'text-slate-500'} />
          <span className={`text-[9px] font-black uppercase tracking-widest ${isHeating ? 'text-orange-400' : 'text-slate-500'}`}>
            {isHeating ? 'Active Protection' : 'Monitoring'}
          </span>
        </div>
      </div>

      {/* Central Visual Area */}
      <div className="relative h-56 w-full flex items-center justify-center">
        
        {/* Soil Base */}
        <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-[#1a1308] to-slate-900/50 rounded-b-3xl border-t border-white/5 overflow-hidden">
          {/* Mineral Health Visual */}
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="mineral-dot absolute w-1 h-1 bg-emerald-400/40 rounded-full" 
              style={{ 
                left: `${Math.random() * 100}%`, 
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }} 
            />
          ))}
          
          {/* Conduction Rods */}
          {strategy === 'Conduction' && isHeating && (
            <div className="absolute inset-0 flex justify-around items-end pb-2 px-10">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i} 
                  className="soil-rod w-1 h-16 bg-orange-500/60 rounded-full" 
                  style={{ animationDelay: `${i * 0.3}s` }} 
                />
              ))}
            </div>
          )}
        </div>

        {/* Plant Visual */}
        <div className="relative z-20 flex flex-col items-center">
          <div className="relative">
            <Sprout size={84} className={`transition-colors duration-1000 ${isHeating ? 'text-emerald-400' : 'text-emerald-700'}`} strokeWidth={1.5} />
            {/* Heat Strategy Overlay */}
            {isHeating && strategy === 'Convection' && particles.map(p => (
              <div 
                key={p.id}
                className="convection-part absolute w-8 h-8 bg-blue-400/10 blur-xl rounded-full"
                style={{ 
                  left: `${p.x}%`, 
                  bottom: '0%', 
                  '--dur': `${p.dur}s`,
                  animationDelay: `${p.delay}s`
                } as any}
              />
            ))}
            {isHeating && strategy === 'Radiation' && particles.slice(0, 6).map(p => (
              <div 
                key={p.id}
                className="radiant-part absolute w-1 h-20 bg-gradient-to-b from-orange-400/40 to-transparent rounded-full"
                style={{ 
                  left: `${p.x}%`, 
                  top: '-40px', 
                  '--dur': `${p.dur}s`,
                  animationDelay: `${p.delay}s`
                } as any}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Footer */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800 flex flex-col items-center">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Comfort Index</span>
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="text-xs font-bold text-white">
              {stats.temperature > plant.minTemp ? 'OPTIMAL' : 'RECOVERING'}
            </span>
          </div>
        </div>
        <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800 flex flex-col items-center">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Mineral Stability</span>
          <div className="flex items-center gap-2">
            <AlertCircle size={14} className={stats.soilHealth > 90 ? 'text-emerald-400' : 'text-amber-400'} />
            <span className="text-xs font-bold text-white">{stats.soilHealth.toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantThermalVisualizer;

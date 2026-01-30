
import React, { useMemo } from 'react';
import { OperationMode, DeviceStats, DeploymentSite, PlantRequirement } from '../types';
import { Cpu, Wind, Zap, Thermometer, Filter, Droplets, Activity } from 'lucide-react';

interface Props {
  mode: OperationMode;
  stats: DeviceStats;
  site: DeploymentSite;
  plant?: PlantRequirement;
}

const AnimatedVisualizer: React.FC<Props> = ({ mode, stats, site, plant }) => {
  const isActive = mode !== OperationMode.OFF;
  const isField = mode === OperationMode.FIELD;
  const isRoad = mode === OperationMode.ROAD;
  const isHeating = stats.isHeating;
  const roadHeating = stats.roadDefogIntensity > 10;

  // Background ambient fog
  const ambientFog = useMemo(() => [...Array(25)].map(((_, i) => ({
    id: i,
    width: 200 + Math.random() * 250,
    height: 150 + Math.random() * 200,
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 20 + Math.random() * 25,
    delay: -Math.random() * 30,
  }))), []);

  // Intake fog particles
  const intakeParticles = useMemo(() => [...Array(15)].map(((_, i) => ({
    id: i,
    angle: (i / 15) * Math.PI * 2,
    distance: 140 + Math.random() * 120,
    duration: 1.2 + Math.random() * 1.8,
    delay: -Math.random() * 3,
    size: 15 + Math.random() * 25
  }))), []);

  const visibleFogCount = Math.floor((stats.fogDensity / 100) * ambientFog.length);

  return (
    <div className="glass rounded-[3rem] p-8 relative overflow-hidden h-[650px] flex items-center justify-center border-slate-700/50 shadow-2xl bg-[#0a0c10] transition-all duration-1000">
      <style>{`
        @keyframes sun-glow {
          0%, 100% { opacity: 0.05; filter: blur(60px); }
          50% { opacity: 0.15; filter: blur(100px); }
        }
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        @keyframes intake-flow {
          0% { transform: translate(var(--startX), var(--startY)) scale(2); opacity: 0; filter: blur(15px); }
          20% { opacity: 0.5; }
          80% { opacity: 0.3; }
          100% { transform: translate(0, 0) scale(0.3); opacity: 0; filter: blur(2px); }
        }
        @keyframes thermal-flicker {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px orange); }
          50% { opacity: 0.7; filter: drop-shadow(0 0 15px orange); }
        }
        @keyframes gear-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes callout-line {
          0% { width: 0; opacity: 0; }
          100% { width: 60px; opacity: 1; }
        }
        .blueprint-grid {
          background-image: 
            linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: grid-move 10s infinite linear;
        }
        .sun-aura { animation: sun-glow 10s infinite ease-in-out; }
        .intake-part { animation: intake-flow var(--dur) infinite ease-in; }
        .thermal-rod { animation: thermal-flicker 0.4s infinite ease-in-out; }
        .gear-spin { animation: gear-rotate 4s infinite linear; }
        .callout { animation: callout-line 1s forwards ease-out; }
      `}</style>

      {/* Blueprint/Machinery Background */}
      <div className="absolute inset-0 blueprint-grid z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full sun-aura -mr-48 -mt-48" />

      {/* Ambient Fog Background */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {ambientFog.slice(0, visibleFogCount).map((p) => (
          <div
            key={p.id}
            className="absolute bg-white/5 blur-[90px] rounded-full"
            style={{ 
              width: p.width, 
              height: p.height, 
              top: `${p.top}%`, 
              left: `${p.left}%`,
              transition: 'all 2s ease-in-out'
            }}
          />
        ))}
      </div>

      {/* Main Machinery Unit (X-Ray Technical View) */}
      <div className={`relative z-40 flex flex-col items-center transition-all duration-1000 ${isActive ? 'scale-100' : 'scale-95 grayscale opacity-50'}`}>
        
        {/* Unit Chassis (Exposed Industrial Style) */}
        <div className="w-[340px] h-[580px] bg-[#1a1c22] border-[2px] border-slate-700 rounded-lg shadow-[0_0_80px_rgba(0,0,0,0.8)] relative overflow-hidden ring-1 ring-white/10 flex flex-col">
          
          {/* Top Panel: Solar & Cooling Fins */}
          <div className="h-16 w-full bg-[#121418] border-b border-slate-800 flex flex-col items-center justify-between py-2">
             <div className="flex gap-1 w-full px-4">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="flex-1 h-4 bg-slate-900 border border-slate-800 rounded-sm relative">
                    <div className={`absolute inset-0 bg-blue-500/20 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                ))}
             </div>
             <div className="text-[7px] font-black text-slate-500 uppercase tracking-[0.4em]">Thermodynamic Cooler Array</div>
          </div>

          {/* Hazard Stripes */}
          <div className="h-2 w-full bg-yellow-500 flex">
             {[...Array(20)].map((_, i) => (
               <div key={i} className="flex-1 h-full bg-black skew-x-[45deg]" />
             ))}
          </div>

          {/* Intake Core (Exposed Turbine) */}
          <div className="h-36 w-full bg-[#1a1c22] border-b border-slate-800 flex items-center justify-center relative">
            {/* Technical Callout: Intake */}
            <div className="absolute left-[10px] top-4 z-50 flex items-center gap-2">
              <div className="h-[1px] w-8 bg-slate-600 callout" />
              <div className="text-[8px] font-mono text-slate-400 bg-slate-900/80 px-1">VORTEX_INDUCTION_v2.4</div>
            </div>

             {isActive && intakeParticles.map((p) => (
               <div
                key={p.id}
                className="intake-part absolute bg-white/10 blur-xl rounded-full pointer-events-none"
                style={{
                  width: p.size,
                  height: p.size,
                  '--startX': `${Math.cos(p.angle) * p.distance}px`,
                  '--startY': `${Math.sin(p.angle) * p.distance}px`,
                  '--dur': `${p.duration}s`,
                  animationDelay: `${p.delay}s`
                } as any}
               />
             ))}

             <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 border-2 border-slate-800 rounded-full border-dashed animate-spin" style={{ animationDuration: '10s' }} />
                <div className={`w-20 h-20 rounded-full bg-slate-900 border-4 border-slate-800 flex items-center justify-center overflow-hidden shadow-inner ${isActive ? 'ring-2 ring-emerald-500/20' : ''}`}>
                   <Wind className={`text-slate-700 ${isActive ? 'animate-spin' : ''}`} size={40} style={{ animationDuration: '0.8s' }} />
                </div>
                {/* Pre-heat coil ring */}
                <div className={`absolute inset-0 rounded-full border-4 border-orange-500/10 blur-[2px] transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
             </div>
          </div>

          {/* Processing Core: ESP32 Chip & Circuits */}
          <div className="h-32 w-full bg-[#121418] border-b border-slate-800 p-4 flex gap-4">
             <div className="flex-1 h-full bg-slate-900/50 rounded-lg border border-slate-800 flex flex-col items-center justify-center relative group">
                {/* ESP32 Mockup */}
                <div className={`w-12 h-12 bg-slate-800 rounded border-2 border-slate-700 flex items-center justify-center shadow-lg transition-colors ${isActive ? 'border-emerald-500/50 shadow-emerald-900/20' : ''}`}>
                   <Cpu size={24} className={isActive ? 'text-emerald-400 animate-pulse' : 'text-slate-600'} />
                </div>
                <div className="text-[8px] font-mono text-slate-500 mt-2">ESP32-S3_SOC</div>
                
                {/* Circuit Lines */}
                <div className="absolute top-2 left-2 w-4 h-[1px] bg-slate-700" />
                <div className="absolute top-2 right-2 w-4 h-[1px] bg-slate-700" />
                <div className="absolute bottom-2 left-2 w-4 h-[1px] bg-slate-700" />
                <div className="absolute bottom-2 right-2 w-4 h-[1px] bg-slate-700" />
             </div>

             <div className="flex-1 h-full bg-slate-900/50 rounded-lg border border-slate-800 p-2 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                   <Activity size={10} className="text-slate-600" />
                   <div className="flex gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                      <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-amber-500' : 'bg-slate-700'}`} />
                   </div>
                </div>
                <div className="space-y-1">
                   <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${stats.efficiencyLevel === 'HIGH' ? 90 : 60}%` }} />
                   </div>
                   <div className="flex justify-between text-[7px] font-mono text-slate-500">
                      <span>LOAD</span>
                      <span>{isActive ? '82%' : '0%'}</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Filtration Stack (Exposed HEPA/Carbon) */}
          <div className="h-28 w-full bg-[#1a1c22] border-b border-slate-800 p-4 flex flex-col gap-2 relative">
             <div className="absolute right-[10px] top-2 z-50 flex items-center gap-2">
                <div className="text-[8px] font-mono text-slate-400 bg-slate-900/80 px-1">HEPA_CARBON_v7</div>
                <div className="h-[1px] w-8 bg-slate-600 callout" />
             </div>

             <div className="flex-1 border border-slate-800 rounded flex overflow-hidden">
                <div className="w-1/3 h-full bg-slate-900 flex items-center justify-center border-r border-slate-800">
                   <div className="flex flex-col gap-1">
                      {[...Array(4)].map((_, i) => <div key={i} className="w-8 h-1 bg-slate-800 rounded-full" />)}
                   </div>
                </div>
                <div className="flex-1 h-full bg-slate-950 p-2 flex flex-col justify-center gap-1">
                   <div className="h-2 w-full bg-slate-900 rounded-sm relative overflow-hidden">
                      <div className={`h-full bg-emerald-500 transition-all duration-1000 ${isActive ? 'opacity-40 animate-pulse' : 'opacity-0'}`} style={{ width: `${stats.filterHealth}%` }} />
                   </div>
                   <div className="text-[7px] font-mono text-slate-600 uppercase">Particulate Scrubber Status</div>
                </div>
             </div>
          </div>

          {/* Thermal Output Array (Heaters) */}
          <div className="h-24 w-full bg-[#121418] border-b border-slate-800 p-4 flex flex-col gap-3 relative">
             <div className="flex justify-around items-center h-full">
                {[...Array(8)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-2 h-12 rounded-sm transition-all duration-700 border border-slate-800 ${isHeating || roadHeating ? 'bg-orange-600 thermal-rod' : 'bg-slate-900'}`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  />
                ))}
             </div>
             {(isHeating || roadHeating) && (
               <div className="absolute inset-0 bg-orange-500/5 animate-pulse pointer-events-none" />
             )}
          </div>

          {/* Bottom Reservoir (Liquid Harvest) */}
          <div className="flex-1 bg-slate-950 p-4 flex gap-4">
             <div className="flex-1 h-full rounded-lg bg-black border border-slate-800 overflow-hidden relative shadow-inner">
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-blue-500/40 transition-all duration-1000 flex items-center justify-center overflow-hidden" 
                  style={{ height: `${Math.min(100, stats.waterStored * 12)}%` }}
                >
                  <div className="w-full h-full bg-gradient-to-t from-blue-900/40 to-transparent" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 z-20">
                   <Droplets size={12} className="text-blue-400 opacity-60" />
                   <span className="text-[10px] font-mono font-black text-white/80">{stats.waterStored.toFixed(2)} L</span>
                </div>
             </div>
             
             <div className="w-1/3 h-full flex flex-col gap-2">
                <div className="flex-1 bg-slate-900 rounded border border-slate-800 flex items-center justify-center">
                   <Thermometer size={14} className={isActive ? 'text-rose-400' : 'text-slate-700'} />
                </div>
                <div className="flex-1 bg-slate-900 rounded border border-slate-800 flex items-center justify-center">
                   <Filter size={14} className={isActive ? 'text-emerald-400' : 'text-slate-700'} />
                </div>
             </div>
          </div>
        </div>

        {/* External Indicators */}
        <div className="mt-8 flex gap-8">
           <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full border border-white/10 ${isActive ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-slate-800'}`} />
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">System_Ready</span>
           </div>
           <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full border border-white/10 ${stats.safetyLevel === 'CRITICAL' ? 'bg-rose-500 animate-ping' : (isActive ? 'bg-blue-500' : 'bg-slate-800')}`} />
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Logic_Link</span>
           </div>
        </div>
      </div>

      {/* Floating Mechanical Symbols */}
      <div className="absolute top-12 left-12 opacity-10 pointer-events-none">
        <Zap size={120} className="text-white" />
      </div>
      <div className="absolute bottom-12 left-12 opacity-10 pointer-events-none">
        <Cpu size={100} className="text-white gear-spin" />
      </div>

      {/* Site Technical Label */}
      <div className="absolute bottom-12 right-12 z-50 pointer-events-none">
        <div className="bg-[#0d1117]/80 backdrop-blur-md px-6 py-4 rounded-xl border border-slate-700 flex flex-col items-end gap-1 shadow-2xl">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">DEPLOYMENT::{site}</span>
           </div>
           <div className="text-[8px] font-mono text-slate-500">v7.5.0-STABLE_CORE</div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedVisualizer;

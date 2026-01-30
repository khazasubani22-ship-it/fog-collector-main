
import React, { useMemo } from 'react';
import { Droplets, Wind, Filter, Zap, ArrowDown, Info, ShieldCheck, ThermometerSnowflake, Droplet } from 'lucide-react';

interface StageProps {
  title: string;
  icon: React.ElementType;
  process: string;
  hardware: string;
  input: string;
  utility: string;
  isActive: boolean;
  color: string;
  delay: number;
}

const Stage: React.FC<StageProps> = ({ title, icon: Icon, process, hardware, input, utility, isActive, color, delay }) => (
  <div 
    className={`group relative flex flex-col p-6 rounded-[2.5rem] border transition-all duration-1000 ${
      isActive 
        ? `bg-slate-900/60 border-${color}-500/20 shadow-xl` 
        : 'bg-slate-950/20 border-slate-800/40 opacity-40'
    }`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    {/* Stage Connector Flow */}
    {isActive && (
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <div className="flex flex-col items-center">
          <div className={`w-1 h-8 bg-gradient-to-b from-${color}-500/50 to-transparent animate-pulse`} />
          <ArrowDown size={14} className={`text-${color}-400 animate-bounce`} />
        </div>
      </div>
    )}

    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-4">
        <div className={`p-4 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner group-hover:scale-110 transition-transform duration-500 ${isActive ? `text-${color}-400 shadow-${color}-900/20` : 'text-slate-600'}`}>
          <Icon size={24} className={isActive ? 'animate-pulse' : ''} />
        </div>
        <div>
          <h4 className={`font-black text-sm uppercase tracking-tighter ${isActive ? 'text-slate-100' : 'text-slate-500'}`}>{title}</h4>
          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 uppercase tracking-widest ${isActive ? `text-${color}-400` : 'text-slate-600'}`}>
            Stage {delay / 100 + 1}
          </span>
        </div>
      </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-3">
        <div>
          <span className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-1">
            <Wind size={10} /> Input Component
          </span>
          <p className="text-[11px] text-slate-200 font-medium">{input}</p>
        </div>
        <div>
          <span className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-1">
            <Zap size={10} /> Core Hardware
          </span>
          <p className="text-[11px] text-slate-400 italic">{hardware}</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <span className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-1">
            <Info size={10} /> Processing Logic
          </span>
          <p className="text-[11px] text-slate-300 leading-tight">{process}</p>
        </div>
        <div className={`p-3 rounded-2xl border ${isActive ? `bg-${color}-500/5 border-${color}-500/20` : 'bg-slate-900 border-slate-800'}`}>
          <span className={`text-[9px] font-black uppercase tracking-widest ${isActive ? `text-${color}-400` : 'text-slate-500'}`}>Utility:</span>
          <p className={`text-[11px] font-bold mt-1 ${isActive ? 'text-slate-200' : 'text-slate-600'}`}>{utility}</p>
        </div>
      </div>
    </div>
  </div>
);

const LiquefactionPipeline: React.FC<{ active: boolean }> = ({ active }) => {
  return (
    <div className="glass rounded-[3rem] p-10 space-y-8 border border-blue-500/10 shadow-2xl relative overflow-hidden">
      {/* Background Flow Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
         <div className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-blue-500/50 via-emerald-500/50 to-amber-500/50 blur-xl" />
      </div>

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-600/20 rounded-3xl border border-blue-500/30 shadow-lg shadow-blue-900/20">
            <Droplet className="text-blue-400" size={28} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Atmospheric Liquefaction</h3>
            <p className="text-xs text-slate-400 font-medium">Phase-Shift Recovery & Thermal Harvesting</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-slate-900/80 px-4 py-2 rounded-2xl border border-slate-800">
           <div className="flex flex-col items-end">
             <span className="text-[9px] text-slate-500 font-black uppercase">Status</span>
             <span className={`text-xs font-bold ${active ? 'text-emerald-400' : 'text-slate-500'}`}>{active ? 'OPTIMIZED HARVEST' : 'STANDBY'}</span>
           </div>
           <div className={`w-3 h-3 rounded-full ${active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-10 relative z-10">
        <Stage 
          title="Vapor Entrapment"
          icon={Wind}
          input="Atmospheric Water Vapor (Fog/Humidity)"
          process="Utilizes high-velocity vortex suction to draw in ambient fog particles while measuring saturation via optical laser scattering."
          hardware="Vortex-X Axial Fans + Optical Laser Scintillation Sensors"
          utility="Initial reduction of road fog density to improve immediate visibility for drivers."
          isActive={active}
          color="blue"
          delay={0}
        />
        <Stage 
          title="Pollutant Scrubbing"
          icon={Filter}
          input="PM2.5, Soot, Carbon Monoxide & Smog"
          process="The humid air passes through a multi-layer electrostatic and ceramic filter bed, stripping all industrial and vehicular toxins."
          hardware="HEPA-H13 Fiber Mesh + Coconut-Active Carbon Shell"
          utility="Purifies air before moisture conversion, ensuring the collected water is organic-grade safe."
          isActive={active}
          color="emerald"
          delay={100}
        />
        <Stage 
          title="Thermal Decompression"
          icon={ThermometerSnowflake}
          input="Purified Humid Air Mass"
          process="Humid air is rapidly chilled below its dew point. Thermoelectric plates pull latent heat away, forcing vapor into a liquid state."
          hardware="Peltier Thermoelectric Modules + Titanium Cold-Friction Fins"
          utility="Harvests pure distilled water and recaptures thermal energy for the 'Agricultural Heat Dome'."
          isActive={active}
          color="blue"
          delay={200}
        />
        <Stage 
          title="Root-Zone Dispatch"
          icon={ShieldCheck}
          input="Distilled Liquid H2O + Recovered Heat"
          process="Collected water is gravity-fed to the storage tank while dry, warm air is directed to the plant beds via Coanda-exhaust."
          hardware="Capillary Low-Power Pumps + Directional Flow Vents"
          utility="Irrigates crops and provides critical warmth to survive sub-zero winter temperatures."
          isActive={active}
          color="amber"
          delay={300}
        />
      </div>

      <footer className="pt-8 border-t border-slate-800/50 relative z-10">
        <div className="bg-slate-900/50 p-6 rounded-[2rem] border border-blue-500/10 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-950 flex items-center justify-center border border-slate-800 flex-shrink-0">
            <Zap className="text-amber-400" size={24} />
          </div>
          <div className="space-y-1">
             <h4 className="text-xs font-black text-slate-100 uppercase tracking-widest">Efficiency Algorithm</h4>
             <p className="text-[11px] text-slate-400 leading-relaxed">
               The ESP32 controller manages the <span className="text-blue-400 font-bold">Adiabatic Differential</span>—adjusting fan speed based on humidity sensors to prevent ice build-up on the fins during minus temperatures. This maintains a steady flow of <span className="text-emerald-400 font-bold">filtered road air</span> and nutrient-safe water for cultivation.
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LiquefactionPipeline;

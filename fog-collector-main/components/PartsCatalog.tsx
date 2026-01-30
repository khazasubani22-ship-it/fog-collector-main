
import React from 'react';
import { Cpu, Wind, Droplets, Thermometer, Zap, Layers, Activity, ChevronDown, Filter, Sparkles, Sun, Battery, Eye, ShieldCheck, Microscope } from 'lucide-react';

const PartsCatalog: React.FC = () => {
  const parts = [
    {
      name: "ESP32-S3 AI Logic Controller",
      icon: Cpu,
      use: "The 'Brain' - manages sensor fusion and thermal PID loops for plants.",
      description: "Dual-core 240MHz processor. Runs the adaptive mineral-protection algorithm to ensure soil health isn't damaged during minus-degree heating cycles.",
      connection: "WiFi/LoRa/I2C/PWM Hub",
      color: "text-purple-400"
    },
    {
      name: "Tri-Sensor Fusion Suite",
      icon: Microscope,
      use: "Detection of fog density, pollution levels, and visibility range.",
      description: "Combines a PM2.5 Laser Sensor, Optical Visibility Sensor, and High-Precision Humidity Probe. Uses AI-filtering to ensure budget-friendly sensors work with 99% accuracy.",
      connection: "Direct I2C Sensor Bus",
      color: "text-blue-400"
    },
    {
      name: "HEPA-Carbon Scrubbing Stack",
      icon: Filter,
      use: "Pollution filtration - captures road soot, PM2.5, and toxins in the fog.",
      description: "H13 Grade HEPA combined with Coconut-shell Activated Carbon. Filters 99.97% of harmful particulates before moisture is converted to plant water.",
      connection: "Vortex Intake Seal",
      color: "text-emerald-400"
    },
    {
      name: "Ceramic PTC Heating Array",
      icon: Thermometer,
      use: "Adaptive Heat Delivery - provides survival heat to plants and clears road fog.",
      description: "Supports Conduction (soil), Convection (air), and Radiation (leaves). Modulates intensity to survive temperatures down to -20°C without harming soil minerals.",
      connection: "High-Current PWM Lead",
      color: "text-orange-400"
    },
    {
      name: "Recycled Grade-5 Titanium Chassis",
      icon: ShieldCheck,
      use: "Eco-friendly protection - survives harsh winter salts and extreme cold.",
      description: "Sourced from industrial scrap. Lightweight and 100% corrosion resistant. Thermally insulated to maintain internal efficiency.",
      connection: "Unit Frame",
      color: "text-slate-400"
    },
    {
      name: "Aero-Condenser Matrix",
      icon: Droplets,
      use: "Atmospheric water recovery unit - compresses fog into irrigation water.",
      description: "Uses the Peltier effect to force condensation. Stores hazardous pollutants in the filter while releasing clean, distilled H2O to side-reservoirs.",
      connection: "Hydraulic Output Line",
      color: "text-blue-500"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="glass rounded-[2.5rem] p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-100 flex items-center gap-4">
              <Zap className="text-amber-400" /> Device Hardware Inventory
            </h2>
            <p className="text-slate-400 mt-2 text-sm max-w-xl">
              A comprehensive breakdown of the specialized modules used to bridge the gap between high-performance requirements and budget-friendly sustainability.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-2xl">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Unit Status</span>
            <span className="text-emerald-400 font-bold text-xs">ALL SYSTEMS NOMINAL</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {parts.map((part, i) => (
            <div key={i} className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800 hover:border-amber-500/30 transition-all group flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-2xl bg-slate-950 ${part.color} group-hover:scale-110 transition-transform shadow-lg`}>
                  <part.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-100">{part.name}</h3>
              </div>
              
              <div className="space-y-4 flex-1">
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Functional Role</p>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">{part.use}</p>
                </div>
                
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Engineering Detail</p>
                  <p className="text-xs text-slate-400 leading-relaxed italic">{part.description}</p>
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Interface</p>
                  <p className="text-[10px] text-emerald-500 font-mono font-bold">{part.connection}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-amber-500/5 border border-amber-500/20 p-8 rounded-[2rem] flex flex-col md:flex-row items-center gap-8">
           <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30">
              <ShieldCheck className="text-amber-400" size={32} />
           </div>
           <div className="space-y-2">
              <h4 className="text-sm font-black text-slate-100 uppercase tracking-widest">Budget Optimization Strategy</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                By using an <strong>ESP32-S3</strong> as the central controller, we leverage advanced DSP (Digital Signal Processing) to compensate for lower-cost sensors. This "Software-Defined Sensing" allows us to maintain the project budget while delivering industrial-grade precision in PM2.5 and Visibility detection.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PartsCatalog;

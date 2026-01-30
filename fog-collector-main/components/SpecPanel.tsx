
import React from 'react';
import { Settings, AlertTriangle, RefreshCcw, Leaf, Layers, ShieldCheck, ZapOff, Anchor, Info, Cpu, HardDrive } from 'lucide-react';

const SpecPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in zoom-in duration-500">
      <div className="glass rounded-[2.5rem] p-10 space-y-8">
        <h2 className="text-3xl font-black text-emerald-400 flex items-center gap-4">
          <Settings size={32} /> Device Architecture
        </h2>
        
        <section className="space-y-6">
          <div className="bg-slate-900/60 p-6 rounded-3xl border border-blue-500/20">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
               <Anchor size={22} className="text-blue-400" /> Grade-5 Recycled Titanium
            </h3>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              We use <strong>Recycled Titanium Alloy (Ti-6Al-4V)</strong> for the main body. It offers the highest strength-to-weight ratio, 
              ensuring the device is durable enough for high-traffic roads but light enough for field deployment. It is 
              sourced from aerospace waste to minimize the carbon footprint.
            </p>
          </div>

          <div className="bg-slate-900/60 p-6 rounded-3xl border border-purple-500/20">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
               <Cpu size={22} className="text-purple-400" /> ESP32 Management Layer
            </h3>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              The <strong>ESP32</strong> handles 4 critical tasks: 
              1. PWM control for <strong>Adaptive Heating</strong>. 
              2. Sensor Data Fusion (clearing "noise" from budget sensors). 
              3. Power management for 100% solar uptime. 
              4. Monitoring <strong>Soil Mineral Stability</strong> during survival heating.
            </p>
          </div>

          <div className="bg-emerald-500/10 p-6 rounded-3xl border border-emerald-500/20">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3">
               <HardDrive size={22} className="text-emerald-400" /> HEPA + Carbon Filtering
            </h3>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              The intake system uses a <strong>Dual-Stage Filtration Matrix</strong>. HEPA layers trap 
              particulate pollution, while Activated Carbon neutralizes toxic gasses. This keeps the 
              atmosphere clean and ensures the side-released water is pure enough for crop hydration.
            </p>
          </div>
        </section>
      </div>

      <div className="glass rounded-[2.5rem] p-10 space-y-8">
        <h2 className="text-3xl font-black text-rose-400 flex items-center gap-4">
          <ZapOff size={32} /> Drawbacks & Solutions
        </h2>
        
        <div className="space-y-6">
          <div className="bg-rose-500/5 p-6 rounded-3xl border border-rose-500/10">
            <div className="flex justify-between items-start">
              <h4 className="font-black text-rose-300 uppercase tracking-widest text-xs">Drawback: Sensor Durability</h4>
              <span className="bg-rose-500/20 text-rose-400 text-[10px] px-2 py-1 rounded">Budget Constraint</span>
            </div>
            <p className="text-slate-400 text-sm mt-2">
              Low-cost PM sensors often fail due to moisture ingress in high-fog environments.
            </p>
            <div className="mt-4 p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
               <p className="text-emerald-400 text-xs font-black uppercase tracking-widest">Recovery Strategy</p>
               <p className="text-slate-300 text-xs mt-1">We've integrated a <strong>Sensor Pre-Dryer Coil</strong> that warms the air slightly before it hits the sensor, preventing condensation damage and extending life by 300%.</p>
            </div>
          </div>

          <div className="bg-rose-500/5 p-6 rounded-3xl border border-rose-500/10">
            <div className="flex justify-between items-start">
              <h4 className="font-black text-rose-300 uppercase tracking-widest text-xs">Drawback: Soil Mineral Loss</h4>
              <span className="bg-rose-500/20 text-rose-400 text-[10px] px-2 py-1 rounded">Biological Risk</span>
            </div>
            <p className="text-slate-400 text-sm mt-2">
              Excessive heat supplied to soil in sub-zero temps can bake out essential nutrients.
            </p>
            <div className="mt-4 p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
               <p className="text-emerald-400 text-xs font-black uppercase tracking-widest">Recovery Strategy</p>
               <p className="text-slate-300 text-xs mt-1">AI-driven <strong>Pulse-Width Modulation (PWM)</strong>. Heat is delivered in short "thermal bursts" synced with soil conductivity sensors to maintain mineral integrity.</p>
            </div>
          </div>

          <div className="bg-slate-900/40 p-6 rounded-3xl border border-blue-500/10">
            <h4 className="font-bold text-blue-300 flex items-center gap-2">
              <Info size={16} /> Maintenance Insight
            </h4>
            <p className="text-slate-400 text-[10px] mt-2 leading-relaxed italic">
              AeroGuard-V is designed for <strong>Modular Repair</strong>. If a low-quality sensor fails, 
              it can be swapped in under 60 seconds without tools. The metal body acts as a massive 
              heat-sink, further protecting sensitive electronic parts from the ESP32 to the batteries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecPanel;

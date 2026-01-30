
import React, { useMemo } from 'react';
import { Droplets, Wind, Zap, MoveRight } from 'lucide-react';

interface Props {
  active: boolean;
  intensity: number; // 0 to 100
}

const FogCompressionVisualizer: React.FC<Props> = ({ active, intensity }) => {
  // Generate random mist particles for the intake side
  const mistParticles = useMemo(() => [...Array(20)].map((_, i) => ({
    id: i,
    top: Math.random() * 80 + 10,
    left: Math.random() * 30,
    duration: 2 + Math.random() * 2,
    delay: -Math.random() * 5,
    size: 4 + Math.random() * 8
  })), []);

  // Generate compression stream particles
  const streamParticles = useMemo(() => [...Array(15)].map((_, i) => ({
    id: i,
    delay: -Math.random() * 2,
    yOffset: (Math.random() - 0.5) * 40
  })), []);

  return (
    <div className="glass rounded-[3rem] p-8 border border-blue-500/10 shadow-2xl relative overflow-hidden h-[400px]">
      <style>{`
        @keyframes mist-float {
          0% { transform: translateX(-20px) scale(1); opacity: 0; }
          20% { opacity: 0.4; }
          100% { transform: translateX(100px) scale(1.5); opacity: 0; }
        }
        @keyframes compress-flow {
          0% { transform: translateX(0) scale(1); opacity: 0; filter: blur(4px); }
          10% { opacity: 1; }
          50% { transform: translateX(150px) scale(0.3); filter: blur(0px); }
          100% { transform: translateX(240px) translateY(80px) scale(1.2); opacity: 0; }
        }
        @keyframes vortex-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes drop-fall {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(120px) scale(1.2); opacity: 0; }
        }
        .mist-blob { animation: mist-float var(--dur) infinite linear; }
        .stream-part { animation: compress-flow 2s infinite cubic-bezier(0.45, 0.05, 0.55, 0.95); }
        .vortex-ring { animation: vortex-spin 4s infinite linear; }
        .liquid-drop { animation: drop-fall 1.5s infinite ease-in; }
      `}</style>

      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-2xl border border-blue-500/30">
            <Droplets className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-black text-white uppercase tracking-tight">Phase-Shift Chamber</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Molecular Compression View</p>
          </div>
        </div>
        {active && (
          <div className="flex items-center gap-2 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            <Zap size={12} className="text-blue-400 animate-pulse" />
            <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Compression Active</span>
          </div>
        )}
      </div>

      <div className="relative h-64 w-full flex items-center justify-between px-4">
        {/* Left Section: Ambient Fog (Intake) */}
        <div className="w-1/4 h-full relative flex flex-col justify-center">
          <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full" />
          <Wind className="text-slate-700 absolute -left-4 top-1/2 -translate-y-1/2" size={48} />
          {active && mistParticles.map(p => (
            <div 
              key={p.id}
              className="mist-blob absolute bg-white/20 blur-md rounded-full"
              style={{ 
                top: `${p.top}%`, 
                left: `${p.left}%`, 
                width: p.size, 
                height: p.size, 
                '--dur': `${p.duration}s`,
                animationDelay: `${p.delay}s`
              } as any}
            />
          ))}
          <span className="absolute bottom-4 left-0 text-[8px] font-black text-slate-500 uppercase tracking-widest">Intake Mist</span>
        </div>

        {/* Middle Section: Compression Vortex */}
        <div className="flex-1 h-full relative flex items-center justify-center">
          {/* Vortex Funnel Visual */}
          <div className="absolute w-48 h-48 border-2 border-dashed border-blue-500/10 rounded-full vortex-ring" />
          <div className="absolute w-32 h-32 border border-blue-500/20 rounded-full vortex-ring" style={{ animationDirection: 'reverse' }} />
          
          {/* Compression Path */}
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent absolute" />
          
          {active && streamParticles.map(p => (
            <div 
              key={p.id}
              className="stream-part absolute bg-blue-400/60 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.5)]"
              style={{ 
                top: `calc(50% + ${p.yOffset}px)`, 
                left: '10%',
                width: '6px',
                height: '6px',
                animationDelay: `${p.delay}s`
              }}
            />
          ))}

          <div className="bg-slate-900/80 backdrop-blur-md border border-white/5 p-4 rounded-2xl z-20 flex flex-col items-center">
             <MoveRight className="text-blue-500 mb-1" size={16} />
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Adiabatic</span>
             <span className="text-[11px] font-bold text-blue-400">Pressure Rise</span>
          </div>
        </div>

        {/* Right Section: Condensation & Collection */}
        <div className="w-1/4 h-full relative flex flex-col items-center">
          <div className="absolute inset-0 bg-blue-600/10 blur-3xl rounded-full" />
          
          {/* Collection Core */}
          <div className="w-20 h-20 rounded-full border-4 border-slate-800 bg-black flex items-center justify-center relative shadow-2xl">
             <div className="w-12 h-12 bg-blue-500/20 rounded-full animate-pulse flex items-center justify-center">
                <Droplets className="text-blue-400" size={24} />
             </div>
             
             {/* Falling Water Drops */}
             {active && [...Array(4)].map((_, i) => (
               <div 
                 key={i} 
                 className="liquid-drop absolute bg-blue-400 w-2 h-4 rounded-full shadow-[0_0_10px_#60a5fa]" 
                 style={{ animationDelay: `${i * 0.4}s`, bottom: '-20px' }}
               />
             ))}
          </div>

          <div className="mt-12 text-center">
             <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-1">Yield Potential</span>
             <span className="text-xs font-black text-blue-400">{(intensity / 10).toFixed(1)} L/min</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
    </div>
  );
};

export default FogCompressionVisualizer;


import React from 'react';
// Added Zap to imports to fix "Cannot find name 'Zap'" error
import { Copy, Terminal, Code2, Droplets, Sparkles, Thermometer, Sun, Battery, Zap } from 'lucide-react';

const javaCode = `/**
 * AeroGuard Solar-Optimizer Framework v7.5
 * Enhanced Thermodynamic Efficiency & Road Safety Logic
 */
public class AeroGuardController {
    
    private final SensorHub sensors; 
    private final SolarController powerHub;
    private final EfficiencyHeater intakeCoil; // Pre-heater for efficiency
    private final RoadProjector visibilityBeam; // High-intensity road defogger
    private final ThermalMatrix plantHeater; 

    /**
     * executionCycle optimized for 100% off-grid reliability
     */
    public void executionCycle() {
        TelemetryData data = sensors.captureTelemetry();
        PowerStats power = powerHub.getStats();

        // 1. Thermodynamic Efficiency Loop
        // Maintains internal temp to prevent icing and optimize condensation yield
        if (data.getInternalTemp() < 15.0) {
            double efficiencyBoost = (15.0 - data.getInternalTemp()) / 10.0;
            intakeCoil.modulate(Math.min(0.5, efficiencyBoost));
        }

        // 2. Road Visibility Mode (Safety Priority)
        if (GlobalSettings.getMode() == Mode.ROAD) {
            if (data.getFogDensity() > Thresholds.FOG_DANGEROUS && power.getBatteryLevel() > 20.0) {
                // Engage High-Intensity Thermal Projection to dissipate road fog
                visibilityBeam.project(data.getFogDensity() * 1.5);
                airPurifier.maximizeIntake();
            }
        }

        // 3. Survival Heating (Field Mode)
        if (GlobalSettings.getMode() == Mode.FIELD) {
            PlantRequirement req = GlobalSettings.getActivePlant();
            if (data.getAirTemp() < req.getMinTemp() + 5) {
                double safeHeat = calculateSurvivalHeat(data.getAirTemp(), power.getBatteryLevel());
                plantHeater.broadcast(safeHeat, req.getTransferMode());
            }
        }

        // 4. Energy-Aware Purge Cycle
        if (power.isCharging() && airPurifier.isObstructed()) {
            airPurifier.triggerSonicPurge();
        }
    }

    private double calculateSurvivalHeat(double temp, double batt) {
        // Budgeting battery for overnight protection
        double dutyCycle = (batt > 50.0) ? 1.0 : (batt / 50.0);
        return Math.min(1.0, (req.getMinTemp() - temp) * 0.2 * dutyCycle);
    }
}`;

const JavaCodeViewer: React.FC = () => {
  return (
    <div className="glass rounded-[2.5rem] p-10 space-y-6 shadow-2xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/20 rounded-2xl border border-amber-500/30">
            <Sun className="text-amber-400" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">Solar Firmware</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Efficiency & Safety Logic v7.5</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 rounded-xl transition-all text-slate-400 hover:text-white border border-slate-800">
           <Copy size={16} />
           <span className="text-xs font-bold">Copy Visibility Logic</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-slate-950 rounded-[2rem] p-8 overflow-x-auto border border-slate-800/50 shadow-inner group">
          <div className="flex items-center gap-2 mb-4 opacity-50">
            <div className="w-3 h-3 rounded-full bg-rose-500" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-2 text-[10px] font-mono text-slate-500">AeroSolarEfficiency.java</span>
          </div>
          <pre className="text-[13px] font-mono text-amber-400/80 leading-relaxed scrollbar-hide">
            <code>{javaCode}</code>
          </pre>
        </div>
        
        <div className="space-y-6">
          <div className="bg-orange-500/10 p-6 rounded-[2rem] border border-orange-500/20 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-orange-400" />
              <h4 className="text-orange-400 font-black text-[10px] uppercase tracking-widest">Road Visibility</h4>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              New High-Intensity IR beam module. Dynamically adjusts energy to clear fog 20 meters ahead of the device path on highways.
            </p>
          </div>
          <div className="bg-rose-500/10 p-6 rounded-[2rem] border border-rose-500/20 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Thermometer size={16} className="text-rose-400" />
              <h4 className="text-rose-400 font-black text-[10px] uppercase tracking-widest">Pre-Heat Coil</h4>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Maintains internal component temperature at 15°C to prevent filter freezing and maximize water condensation yield by 40%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JavaCodeViewer;


import React, { useState, useEffect } from 'react';
import { OperationMode, DeviceStats, DeploymentSite, DeviceAccuracy, TemperatureLevel, FogDensityLevel, DeviceEfficiencyLevel, PlantRequirement } from './types';
import Dashboard from './components/Dashboard';
import AnimatedVisualizer from './components/AnimatedVisualizer';
import SpecPanel from './components/SpecPanel';
import JavaCodeViewer from './components/JavaCodeViewer';
import PartsCatalog from './components/PartsCatalog';
import PlantRequirementsTable from './components/PlantRequirementsTable';
import ControlPanel from './components/ControlPanel';
import LiquefactionPipeline from './components/LiquefactionPipeline';
import FogCompressionVisualizer from './components/FogCompressionVisualizer';
import PlantThermalVisualizer from './components/PlantThermalVisualizer';
import { Activity, Shield, Wind, Leaf, Map, Settings2, Eye, ShieldAlert, Sparkles, Power, Zap, Sun } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<OperationMode>(OperationMode.OFF);
  const [site, setSite] = useState<DeploymentSite>(DeploymentSite.HIGHWAY);
  const [selectedPlantIndex, setSelectedPlantIndex] = useState(0);
  
  const plants: PlantRequirement[] = [
    { name: 'Wheat (Cold-Hardy)', category: 'Grain', minTemp: -5, idealHumidity: 60, heatTransferType: 'Conduction', sensitivity: 'Low' },
    { name: 'Tomatoes', category: 'Vegetable', minTemp: 10, idealHumidity: 70, heatTransferType: 'Convection', sensitivity: 'High' },
    { name: 'Strawberries', category: 'Fruit', minTemp: 2, idealHumidity: 65, heatTransferType: 'Radiation', sensitivity: 'Medium' },
    { name: 'Leafy Greens', category: 'Vegetable', minTemp: 0, idealHumidity: 80, heatTransferType: 'Convection', sensitivity: 'Medium' },
    { name: 'Orchids', category: 'Flower', minTemp: 15, idealHumidity: 90, heatTransferType: 'Radiation', sensitivity: 'High' },
  ];

  const [stats, setStats] = useState<DeviceStats>({
    humidity: 85,
    visibility: 200,
    pm25: 45,
    temperature: -2,
    internalTemp: 15,
    batteryLevel: 85,
    solarYield: 450,
    fogDensity: 75,
    safetyLevel: 'SAFE',
    waterStored: 1.2,
    filterHealth: 98,
    thermalRecovery: 0,
    soilHealth: 100,
    accuracy: DeviceAccuracy.MEDIUM,
    tempLevel: TemperatureLevel.MODERATE,
    fogLevel: FogDensityLevel.HIGH,
    efficiencyLevel: DeviceEfficiencyLevel.MEDIUM,
    roadClearView: 25,
    isCleaning: false,
    isHeating: false,
    heaterIntensity: 0,
    roadDefogIntensity: 0
  });
  const [view, setView] = useState<'dashboard' | 'parts' | 'code' | 'specs'>('dashboard');

  const triggerManualClean = () => {
    if (stats.isCleaning) return;
    setStats(prev => ({ ...prev, isCleaning: true }));
    setTimeout(() => {
      setStats(prev => ({ ...prev, isCleaning: false, filterHealth: 100 }));
    }, 5000);
  };

  const togglePower = () => {
    setMode(prev => prev === OperationMode.OFF ? OperationMode.ROAD : OperationMode.OFF);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        const solarChange = (Math.random() - 0.5) * 10;
        const newSolarYield = Math.max(50, Math.min(600, prev.solarYield + solarChange));

        if (mode === OperationMode.OFF) {
          return {
            ...prev,
            solarYield: newSolarYield,
            batteryLevel: Math.min(100, prev.batteryLevel + 0.1),
            thermalRecovery: 0,
            roadDefogIntensity: 0,
            accuracy: DeviceAccuracy.LOW,
            efficiencyLevel: DeviceEfficiencyLevel.LOW,
            roadClearView: Math.max(0, 100 - prev.fogDensity),
            isHeating: false,
            heaterIntensity: 0,
            internalTemp: Math.max(prev.temperature, prev.internalTemp - 0.5)
          };
        }

        if (prev.isCleaning) return prev;

        const isRoad = mode === OperationMode.ROAD;
        const isField = mode === OperationMode.FIELD;
        const isHighway = site === DeploymentSite.HIGHWAY;
        const currentPlant = plants[selectedPlantIndex];
        
        // ROAD DEFOG LOGIC: Boosts visibility and efficiency by projecting thermal IR
        const targetRoadDefog = isRoad && prev.fogDensity > 40 ? 80 : (isRoad ? 30 : 0);
        const roadDefogIntensity = prev.roadDefogIntensity + (targetRoadDefog - prev.roadDefogIntensity) * 0.1;

        const fogReductionRate = (isHighway ? 1.2 : 0.8) * (1 + roadDefogIntensity / 100);
        const newFog = Math.max(0, prev.fogDensity - fogReductionRate);
        const newPM = Math.max(10, prev.pm25 - (isRoad ? 1.2 : 0.5));
        
        const shouldHeat = isField && prev.temperature < currentPlant.minTemp + 5;
        const plantIntensity = shouldHeat ? Math.min(100, Math.abs(prev.temperature - (currentPlant.minTemp + 10)) * 6) : 0;
        
        const degradation = (prev.pm25 / 1500) + (isHighway ? 0.04 : 0.02);
        const newFilterHealth = Math.max(0, prev.filterHealth - degradation);
        const shouldAutoClean = newFilterHealth < 15;

        // Enhanced Power Drain for Visibility Heaters
        const drainPerSecond = (isRoad ? 0.5 : 0.3) + 
                               (shouldHeat ? plantIntensity / 250 : 0) + 
                               (roadDefogIntensity / 150);
        
        const chargePerSecond = newSolarYield / 2200;
        const newBattery = Math.max(0, Math.min(100, prev.batteryLevel - drainPerSecond + chargePerSecond));

        if (newBattery <= 0) {
          setMode(OperationMode.OFF);
        }

        const newInternalTemp = 15 + (roadDefogIntensity * 0.2) + (plantIntensity * 0.1);
        const newRoadClearView = Math.min(100, (100 - newFog) * (1 + roadDefogIntensity / 200));

        return {
          ...prev,
          solarYield: newSolarYield,
          batteryLevel: newBattery,
          fogDensity: newFog,
          pm25: newPM,
          internalTemp: newInternalTemp,
          filterHealth: newFilterHealth,
          isCleaning: shouldAutoClean,
          isHeating: shouldHeat,
          heaterIntensity: plantIntensity,
          roadDefogIntensity: roadDefogIntensity,
          waterStored: prev.waterStored + 0.025,
          thermalRecovery: isField ? Math.min(85, (85 - newFog) * 0.6) : 0,
          accuracy: newFog > 60 ? DeviceAccuracy.HIGH : DeviceAccuracy.MEDIUM,
          tempLevel: prev.temperature < 0 ? TemperatureLevel.HIGH : TemperatureLevel.MODERATE,
          fogLevel: newFog > 66 ? FogDensityLevel.HIGH : (newFog < 33 ? FogDensityLevel.LOW : FogDensityLevel.MEDIUM),
          efficiencyLevel: newInternalTemp > 25 ? DeviceEfficiencyLevel.HIGH : DeviceEfficiencyLevel.MEDIUM,
          roadClearView: newRoadClearView,
          soilHealth: Math.min(100, Math.max(0, prev.soilHealth - (isField && plantIntensity > 90 ? 0.015 : 0))),
          safetyLevel: newPM > 120 || newFog > 85 ? 'CRITICAL' : (newPM > 70 || newFog > 55 ? 'WARNING' : 'SAFE')
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [mode, site, selectedPlantIndex]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500/30">
      <header className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/20 p-2 rounded-lg">
            <Sun className="text-amber-400 w-6 h-6 animate-pulse" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            AeroGuard<span className="text-emerald-400 font-black">ULTRA-V</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-2 mr-4">
            {['dashboard', 'parts', 'code', 'specs'].map((v) => (
              <button 
                key={v}
                onClick={() => setView(v as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${view === v ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:text-white'}`}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </nav>
          
          <button 
            onClick={togglePower}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-black text-xs tracking-widest transition-all transform active:scale-95 ${mode !== OperationMode.OFF ? 'bg-rose-500/10 text-rose-500 border border-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.1)]' : 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]'}`}
          >
            <Power size={14} />
            {mode === OperationMode.OFF ? 'SOLAR ENGAGE' : 'STANDBY'}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden p-6 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in duration-700">
        {view === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <AnimatedVisualizer mode={mode} stats={stats} site={site} plant={plants[selectedPlantIndex]} />
              <Dashboard stats={stats} mode={mode} setMode={setMode} />
              <PlantRequirementsTable selectedIndex={selectedPlantIndex} onSelect={setSelectedPlantIndex} />
            </div>
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
                <PlantThermalVisualizer plant={plants[selectedPlantIndex]} stats={stats} />
                <FogCompressionVisualizer active={mode !== OperationMode.OFF} intensity={stats.fogDensity} />
                <LiquefactionPipeline active={mode !== OperationMode.OFF} />
                <ControlPanel stats={stats} onManualClean={triggerManualClean} plant={plants[selectedPlantIndex]} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <OperationContext stats={stats} />
                  <SafetyIndicator stats={stats} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <SiteSelector site={site} setSite={setSite} />
                  <QuickControls mode={mode} setMode={setMode} battery={stats.batteryLevel} />
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'parts' && <PartsCatalog />}
        {view === 'code' && <JavaCodeViewer />}
        {view === 'specs' && <SpecPanel />}
      </main>

      <footer className="glass py-6 text-center text-xs text-slate-500 border-t border-slate-800">
        &copy; 2025 AeroGuard Technologies • 100% Solar Powered Zero-Emission System
      </footer>
    </div>
  );
};

const OperationContext: React.FC<{ stats: DeviceStats }> = ({ stats }) => (
  <div className="glass rounded-3xl p-6 space-y-4">
    <h3 className="font-bold text-slate-200 flex items-center gap-2">
      <Settings2 size={18} className="text-purple-400" />
      Solar Intelligence
    </h3>
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
        <p className="text-[10px] text-slate-500 font-black uppercase">Internal Core Temp</p>
        <p className={`text-sm font-bold mt-1 ${stats.internalTemp > 25 ? 'text-orange-400' : 'text-blue-400'}`}>
          {stats.internalTemp.toFixed(1)}°C
        </p>
      </div>
      <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
        <p className="text-[10px] text-slate-500 font-black uppercase">Efficiency Logic</p>
        <p className={`text-sm font-bold mt-1 ${stats.efficiencyLevel === DeviceEfficiencyLevel.HIGH ? 'text-emerald-400' : 'text-amber-400'}`}>
          {stats.efficiencyLevel}
        </p>
      </div>
      <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
        <p className="text-[10px] text-slate-500 font-black uppercase">Visibility Power</p>
        <p className={`text-sm font-bold mt-1 ${stats.roadDefogIntensity > 50 ? 'text-orange-400' : 'text-slate-500'}`}>
          {stats.roadDefogIntensity.toFixed(0)}%
        </p>
      </div>
      <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
        <p className="text-[10px] text-slate-500 font-black uppercase">Thermal Cycle</p>
        <p className={`text-sm font-bold mt-1 text-emerald-400`}>
          OPTIMIZED
        </p>
      </div>
    </div>
  </div>
);

const SafetyIndicator: React.FC<{ stats: DeviceStats }> = ({ stats }) => (
  <div className="glass rounded-3xl p-6 space-y-4">
    <h3 className="font-bold text-slate-200 flex items-center gap-2">
      <ShieldAlert size={18} className="text-rose-400" />
      Road & Safety Levels
    </h3>
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-black text-slate-400 uppercase tracking-widest">
          <span>Enhanced Visibility Range</span>
          <span className="text-emerald-400">{stats.roadClearView.toFixed(0)}%</span>
        </div>
        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500" style={{ width: `${stats.roadClearView}%` }} />
        </div>
      </div>
      <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-2xl border border-slate-800">
        <span className="text-xs font-bold text-slate-400">Road Compliance</span>
        <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest ${stats.safetyLevel === 'SAFE' ? 'bg-emerald-500/20 text-emerald-400' : (stats.safetyLevel === 'WARNING' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400')}`}>
          {stats.safetyLevel}
        </span>
      </div>
    </div>
  </div>
);

const SiteSelector: React.FC<{ site: DeploymentSite, setSite: (s: DeploymentSite) => void }> = ({ site, setSite }) => (
  <div className="glass rounded-3xl p-6 space-y-4">
    <h3 className="font-bold text-slate-200 flex items-center gap-2">
      <Map size={18} className="text-blue-400" />
      Deployment Site
    </h3>
    <div className="flex flex-col gap-2">
      {Object.values(DeploymentSite).map((s) => (
        <button
          key={s}
          onClick={() => setSite(s)}
          className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${site === s ? 'bg-blue-600/20 border border-blue-500/50 text-blue-100' : 'bg-slate-900/50 border border-transparent text-slate-400 hover:bg-slate-800'}`}
        >
          {s.charAt(0) + s.slice(1).toLowerCase()} Site
        </button>
      ))}
    </div>
  </div>
);

const QuickControls: React.FC<{ mode: OperationMode, setMode: (m: OperationMode) => void, battery: number }> = ({ mode, setMode, battery }) => (
  <div className="glass rounded-3xl p-6 space-y-4">
    <h3 className="font-bold text-slate-200 flex items-center gap-2">
      <Zap size={18} className="text-emerald-400" />
      Load Distribution
    </h3>
    <div className="grid grid-cols-1 gap-3">
      <button 
        disabled={mode === OperationMode.OFF || battery < 5}
        onClick={() => setMode(OperationMode.ROAD)}
        className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all transform active:scale-95 ${mode === OperationMode.OFF || battery < 5 ? 'opacity-30 cursor-not-allowed' : ''} ${mode === OperationMode.ROAD ? 'bg-emerald-600 shadow-xl shadow-emerald-900/40 text-white' : 'bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white'}`}
      >
        <Wind size={20} /> Highway Visibility
      </button>
      <button 
        disabled={mode === OperationMode.OFF || battery < 5}
        onClick={() => setMode(OperationMode.FIELD)}
        className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all transform active:scale-95 ${mode === OperationMode.OFF || battery < 5 ? 'opacity-30 cursor-not-allowed' : ''} ${mode === OperationMode.FIELD ? 'bg-amber-600 shadow-xl shadow-amber-900/40 text-white' : 'bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white'}`}
      >
        <Leaf size={20} /> Field Preservation
      </button>
    </div>
  </div>
);

export default App;

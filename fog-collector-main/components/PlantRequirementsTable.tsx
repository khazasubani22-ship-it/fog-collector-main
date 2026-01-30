
import React from 'react';
import { PlantRequirement } from '../types';
import { Check } from 'lucide-react';

interface Props {
  selectedIndex: number;
  onSelect: (idx: number) => void;
}

const PlantRequirementsTable: React.FC<Props> = ({ selectedIndex, onSelect }) => {
  const requirements: PlantRequirement[] = [
    { name: 'Wheat (Cold-Hardy)', category: 'Grain', minTemp: -5, idealHumidity: 60, heatTransferType: 'Conduction', sensitivity: 'Low' },
    { name: 'Tomatoes', category: 'Vegetable', minTemp: 10, idealHumidity: 70, heatTransferType: 'Convection', sensitivity: 'High' },
    { name: 'Strawberries', category: 'Fruit', minTemp: 2, idealHumidity: 65, heatTransferType: 'Radiation', sensitivity: 'Medium' },
    { name: 'Leafy Greens', category: 'Vegetable', minTemp: 0, idealHumidity: 80, heatTransferType: 'Convection', sensitivity: 'Medium' },
    { name: 'Orchids', category: 'Flower', minTemp: 15, idealHumidity: 90, heatTransferType: 'Radiation', sensitivity: 'High' },
  ];

  return (
    <div className="glass rounded-3xl p-8 space-y-6">
      <h3 className="text-xl font-black text-emerald-400 uppercase tracking-widest">Target Crop Selection</h3>
      <p className="text-xs text-slate-400">Select a plant type to activate its specific thermal protection protocol.</p>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-500 uppercase tracking-widest">
              <th className="pb-4">Select</th>
              <th className="pb-4">Plant Type</th>
              <th className="pb-4">Category</th>
              <th className="pb-4">Min Temp</th>
              <th className="pb-4">Strategy</th>
              <th className="pb-4">Sensitivity</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            {requirements.map((plant, i) => (
              <tr 
                key={i} 
                onClick={() => onSelect(i)}
                className={`group border-b border-slate-800/50 cursor-pointer transition-colors ${selectedIndex === i ? 'bg-emerald-500/10' : 'hover:bg-white/5'}`}
              >
                <td className="py-4">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedIndex === i ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-700'}`}>
                    {selectedIndex === i && <Check size={12} strokeWidth={4} />}
                  </div>
                </td>
                <td className={`py-4 font-bold ${selectedIndex === i ? 'text-emerald-400' : 'text-slate-100'}`}>{plant.name}</td>
                <td className="py-4">
                  <span className="text-[10px] font-medium text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
                    {plant.category}
                  </span>
                </td>
                <td className="py-4">{plant.minTemp}°C</td>
                <td className="py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                    plant.heatTransferType === 'Conduction' ? 'bg-orange-500/20 text-orange-400' :
                    plant.heatTransferType === 'Convection' ? 'bg-blue-500/20 text-blue-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {plant.heatTransferType}
                  </span>
                </td>
                <td className="py-4">
                  <span className={`text-[10px] font-bold ${
                    plant.sensitivity === 'High' ? 'text-rose-400' : plant.sensitivity === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {plant.sensitivity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlantRequirementsTable;

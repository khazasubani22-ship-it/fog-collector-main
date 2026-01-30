
export enum OperationMode {
  ROAD = 'ROAD',
  FIELD = 'FIELD',
  OFF = 'OFF'
}

export enum DeploymentSite {
  HIGHWAY = 'HIGHWAY',
  AGRICULTURAL = 'AGRICULTURAL',
  URBAN = 'URBAN'
}

export enum FogIntensity {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH'
}

export enum DeviceAccuracy {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}

export enum TemperatureLevel {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH'
}

export enum FogDensityLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum DeviceEfficiencyLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface DeviceStats {
  humidity: number;
  visibility: number;
  pm25: number;
  temperature: number;
  internalTemp: number; // For internal efficiency monitoring
  batteryLevel: number; 
  solarYield: number; 
  fogDensity: number; 
  safetyLevel: 'SAFE' | 'WARNING' | 'CRITICAL';
  waterStored: number; 
  filterHealth: number; 
  thermalRecovery: number; 
  soilHealth: number; 
  accuracy: DeviceAccuracy;
  tempLevel: TemperatureLevel;
  fogLevel: FogDensityLevel;
  efficiencyLevel: DeviceEfficiencyLevel;
  roadClearView: number; 
  isCleaning: boolean; 
  isHeating: boolean; 
  heaterIntensity: number; 
  roadDefogIntensity: number; // 0 to 100 for visibility heater
}

export interface PlantRequirement {
  name: string;
  category: string;
  minTemp: number;
  idealHumidity: number;
  heatTransferType: 'Conduction' | 'Convection' | 'Radiation';
  sensitivity: 'High' | 'Medium' | 'Low';
}

import { CO2Data, ReactorData, FilterEfficiency, DeviceStatus, Prediction, ReportData, RiskPanel, ControlSystem } from '../types';

// CO2 Data - Entry Floor (Metro İstasyonu Giriş Katı)
export const entryFloorCO2Data: CO2Data = {
  current: 485,
  history: Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000).toISOString(),
    value: 450 + Math.random() * 100 + Math.sin(i / 3) * 30
  })),
  floor: 'entry',
  maxThreshold: 500,
  riskLevel: 'high'
};

// CO2 Data - Filtering Floor (Filtreleme Katı)
export const filteringFloorCO2Data: CO2Data = {
  current: 520,
  history: Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000).toISOString(),
    value: 480 + Math.random() * 120 + Math.sin(i / 3) * 40
  })),
  floor: 'filtering',
  maxThreshold: 500,
  riskLevel: 'critical'
};

// Reactor Data with Thresholds
export const reactorData: ReactorData = {
  temperature: 28.5,
  ph: 6.8,
  humidity: 72.3,
  light: 78.9,
  timestamp: new Date().toISOString(),
  temperatureThreshold: { min: 20, max: 30 },
  phThreshold: { min: 6.5, max: 7.5 },
  humidityThreshold: { min: 60, max: 80 }
};

// Filter Efficiency
export const filterEfficiency: FilterEfficiency = {
  current: 87.5,
  target: 90,
  status: 'warning'
};

// Device Statuses with Auto Mode
export const deviceStatuses: DeviceStatus[] = [
  {
    id: '1',
    name: 'Ana Fan',
    status: 'on',
    type: 'fan',
    autoMode: true,
    currentSpeed: 75,
    maxSpeed: 100
  },
  {
    id: '2',
    name: 'Soğutucu 1',
    status: 'on',
    type: 'cooler',
    autoMode: true
  },
  {
    id: '3',
    name: 'Soğutucu 2',
    status: 'off',
    type: 'cooler',
    autoMode: true
  },
  {
    id: '4',
    name: 'Isıtıcı',
    status: 'off',
    type: 'heater',
    autoMode: true
  },
  {
    id: '5',
    name: 'Pompa A',
    status: 'on',
    type: 'pump',
    autoMode: false
  },
  {
    id: '6',
    name: 'Pompa B',
    status: 'on',
    type: 'pump',
    autoMode: false
  },
  {
    id: '7',
    name: 'Valf 1',
    status: 'off',
    type: 'valve',
    autoMode: false
  },
  {
    id: '8',
    name: 'Valf 2',
    status: 'on',
    type: 'valve',
    autoMode: false
  },
  {
    id: '9',
    name: 'Acil Havalandırma',
    status: 'off',
    type: 'ventilation',
    autoMode: false
  }
];

// Risk Panel Data
export const riskPanelData: RiskPanel = {
  riskLevel: 'critical',
  co2Level: 520,
  filterEfficiency: 87.5,
  emergencyVentilation: false,
  alarmActive: true,
  lastUpdate: new Date().toISOString()
};

// Control System Data
export const controlSystemData: ControlSystem = {
  fanSpeed: 75,
  heaterStatus: 'off',
  coolerStatus: 'on',
  ventilationStatus: 'off',
  autoMode: true,
  lastUpdate: new Date().toISOString()
};

// Predictions
export const predictions: Prediction[] = [
  {
    id: '1',
    type: 'critical',
    message: 'Filtreleme katında CO₂ kritik seviyeye ulaştı!',
    timestamp: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
    severity: 'high'
  },
  {
    id: '2',
    type: 'warning',
    message: 'Giriş katında CO₂ seviyesi yükseliyor',
    timestamp: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    severity: 'medium'
  },
  {
    id: '3',
    type: 'info',
    message: 'Reaktör sıcaklığı normal aralıkta',
    timestamp: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    severity: 'low'
  }
];

// Report Data
export const reportData: ReportData[] = [
  {
    period: 'daily',
    energyConsumption: 2450,
    co2Collected: 1800,
    efficiency: 87.5,
    timestamp: new Date().toISOString()
  },
  {
    period: 'weekly',
    energyConsumption: 16800,
    co2Collected: 12500,
    efficiency: 89.2,
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    period: 'monthly',
    energyConsumption: 72000,
    co2Collected: 54000,
    efficiency: 91.8,
    timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Sensor Locations for Map
export const sensorLocations = [
  { id: 's1', name: 'CO₂ Sensör 1 (Giriş)', x: 100, y: 150, floor: 'Giriş Katı', type: 'co2' },
  { id: 's2', name: 'CO₂ Sensör 2 (Giriş)', x: 300, y: 150, floor: 'Giriş Katı', type: 'co2' },
  { id: 's3', name: 'CO₂ Sensör 1 (Filtreleme)', x: 200, y: 250, floor: 'Filtreleme Katı', type: 'co2' },
  { id: 's4', name: 'CO₂ Sensör 2 (Filtreleme)', x: 400, y: 250, floor: 'Filtreleme Katı', type: 'co2' },
  { id: 's5', name: 'Sıcaklık Sensör', x: 150, y: 350, floor: 'Reaktör Katı', type: 'temp' },
  { id: 's6', name: 'pH Sensör', x: 350, y: 350, floor: 'Reaktör Katı', type: 'ph' },
  { id: 's7', name: 'Nem Sensör', x: 250, y: 450, floor: 'Reaktör Katı', type: 'humidity' }
]; 
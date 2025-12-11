export interface CO2Data {
  current: number;
  history: Array<{
    timestamp: string;
    value: number;
  }>;
  floor: 'entry' | 'filtering';
  maxThreshold: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export interface ReactorData {
  temperature: number;
  ph: number;
  humidity: number;
  light: number;
  timestamp: string;
  temperatureThreshold: { min: number; max: number };
  phThreshold: { min: number; max: number };
  humidityThreshold: { min: number; max: number };
}

export interface FilterEfficiency {
  current: number;
  target: number;
  status: 'good' | 'warning' | 'critical';
}

export interface DeviceStatus {
  id: string;
  name: string;
  status: 'on' | 'off';
  type: 'fan' | 'cooler' | 'heater' | 'pump' | 'valve' | 'ventilation';
  autoMode: boolean;
  currentSpeed?: number;
  maxSpeed?: number;
}

export interface RiskPanel {
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  co2Level: number;
  filterEfficiency: number;
  emergencyVentilation: boolean;
  alarmActive: boolean;
  lastUpdate: string;
}

export interface Prediction {
  id: string;
  type: 'warning' | 'critical' | 'info';
  message: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high';
  floor?: 'entry' | 'filtering' | 'reactor';
}

export interface ReportData {
  period: 'daily' | 'weekly' | 'monthly';
  energyConsumption: number;
  co2Collected: number;
  efficiency: number;
  timestamp: string;
}

export interface ControlSystem {
  fanSpeed: number;
  heaterStatus: 'on' | 'off';
  coolerStatus: 'on' | 'off';
  ventilationStatus: 'on' | 'off';
  autoMode: boolean;
  lastUpdate: string;
} 
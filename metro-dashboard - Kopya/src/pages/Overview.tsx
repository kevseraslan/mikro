import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  entryFloorCO2Data, 
  filteringFloorCO2Data, 
  reactorData, 
  deviceStatuses,
  predictions
} from '../data/dummyData';
import { 
  Thermometer, 
  Droplets, 
  Activity,
  Fan,
  Snowflake,
  Zap,
  Flame,
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const Overview: React.FC = () => {
  // Calculate average CO2 level
  const averageCO2 = Math.round((entryFloorCO2Data.current + filteringFloorCO2Data.current) / 2);
  
  // Determine reactor health
  const getReactorHealth = () => {
    const tempStatus = reactorData.temperature >= reactorData.temperatureThreshold.min && 
                      reactorData.temperature <= reactorData.temperatureThreshold.max;
    const phStatus = reactorData.ph >= reactorData.phThreshold.min && 
                    reactorData.ph <= reactorData.phThreshold.max;
    const humidityStatus = reactorData.humidity >= reactorData.humidityThreshold.min && 
                          reactorData.humidity <= reactorData.humidityThreshold.max;
    
    if (tempStatus && phStatus && humidityStatus) return 'healthy';
    if (!tempStatus || !phStatus || !humidityStatus) return 'warning';
    return 'critical';
  };

  const reactorHealth = getReactorHealth();
  
  // Get critical warnings
  const criticalWarnings = predictions.filter(p => p.type === 'critical' || p.severity === 'high');
  
  // Get device status summary
  const deviceSummary = {
    fan: deviceStatuses.filter(d => d.type === 'fan').length,
    fanActive: deviceStatuses.filter(d => d.type === 'fan' && d.status === 'on').length,
    ventilation: deviceStatuses.filter(d => d.type === 'ventilation').length,
    ventilationActive: deviceStatuses.filter(d => d.type === 'ventilation' && d.status === 'on').length,
    heater: deviceStatuses.filter(d => d.type === 'heater').length,
    heaterActive: deviceStatuses.filter(d => d.type === 'heater' && d.status === 'on').length,
    cooler: deviceStatuses.filter(d => d.type === 'cooler').length,
    coolerActive: deviceStatuses.filter(d => d.type === 'cooler' && d.status === 'on').length,
  };

  // Combined CO2 data for overview chart
  const combinedCO2Data = entryFloorCO2Data.history.map((entry, index) => ({
    timestamp: entry.timestamp,
    entry: entry.value,
    filtering: filteringFloorCO2Data.history[index]?.value || 0,
    average: Math.round((entry.value + (filteringFloorCO2Data.history[index]?.value || 0)) / 2)
  }));

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'text-success-600 bg-success-50 border-success-200';
      case 'warning': return 'text-warning-600 bg-warning-50 border-warning-200';
      case 'critical': return 'text-danger-600 bg-danger-50 border-danger-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'healthy': return '✅';
      case 'warning': return '⚠️';
      case 'critical': return '🚨';
      default: return '❓';
    }
  };

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Ana Ekran</h1>
        <div className="text-sm text-gray-500">
          Son güncelleme: {new Date().toLocaleString('tr-TR')}
        </div>
      </div>

      {/* CO2 Average Level */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">CO₂ Ortalama Seviyesi</h2>
          <div className="text-right">
            <div className={`text-4xl font-bold ${
              averageCO2 > 500 ? 'text-danger-600' : 
              averageCO2 > 450 ? 'text-warning-600' : 'text-success-600'
            }`}>
              {averageCO2}
            </div>
            <div className="text-sm text-gray-500">ppm (Giriş + Filtreleme)</div>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={combinedCO2Data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={(value) => new Date(value).getHours() + ':00'}
              fontSize={12}
            />
            <YAxis fontSize={12} />
            <Tooltip 
              labelFormatter={(value) => new Date(value).toLocaleString('tr-TR')}
              formatter={(value: number, name: string) => [
                value + ' ppm', 
                name === 'entry' ? 'Giriş Katı' : 
                name === 'filtering' ? 'Filtreleme Katı' : 'Ortalama'
              ]}
            />
            <Line 
              type="monotone" 
              dataKey="entry" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Giriş Katı"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="filtering" 
              stroke="#ef4444" 
              strokeWidth={2}
              name="Filtreleme Katı"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="average" 
              stroke="#22c55e" 
              strokeWidth={3}
              name="Ortalama"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Reactor Health Indicator */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">⚗️ Reaktör Sağlığı</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 text-4xl ${
              reactorHealth === 'healthy' ? 'bg-success-100' : 
              reactorHealth === 'warning' ? 'bg-warning-100' : 'bg-danger-100'
            }`}>
              {getHealthIcon(reactorHealth)}
            </div>
            <div className={`text-lg font-bold mb-1 ${
              reactorHealth === 'healthy' ? 'text-success-600' : 
              reactorHealth === 'warning' ? 'text-warning-600' : 'text-danger-600'
            }`}>
              {reactorHealth === 'healthy' ? 'Sağlıklı' : 
               reactorHealth === 'warning' ? 'Uyarı' : 'Kritik'}
            </div>
            <div className="text-sm text-gray-500">Genel Durum</div>
          </div>
          
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
              reactorData.temperature >= reactorData.temperatureThreshold.min && 
              reactorData.temperature <= reactorData.temperatureThreshold.max 
                ? 'bg-success-100' : 'bg-danger-100'
            }`}>
              <Thermometer className={`w-8 h-8 ${
                reactorData.temperature >= reactorData.temperatureThreshold.min && 
                reactorData.temperature <= reactorData.temperatureThreshold.max 
                  ? 'text-success-600' : 'text-danger-600'
              }`} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{reactorData.temperature}°C</div>
            <div className="text-sm text-gray-500">Sıcaklık</div>
          </div>
          
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
              reactorData.ph >= reactorData.phThreshold.min && 
              reactorData.ph <= reactorData.phThreshold.max 
                ? 'bg-success-100' : 'bg-danger-100'
            }`}>
              <Activity className={`w-8 h-8 ${
                reactorData.ph >= reactorData.phThreshold.min && 
                reactorData.ph <= reactorData.phThreshold.max 
                  ? 'text-success-600' : 'text-danger-600'
              }`} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{reactorData.ph}</div>
            <div className="text-sm text-gray-500">pH</div>
          </div>
          
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
              reactorData.humidity >= reactorData.humidityThreshold.min && 
              reactorData.humidity <= reactorData.humidityThreshold.max 
                ? 'bg-success-100' : 'bg-danger-100'
            }`}>
              <Droplets className={`w-8 h-8 ${
                reactorData.humidity >= reactorData.humidityThreshold.min && 
                reactorData.humidity <= reactorData.humidityThreshold.max 
                  ? 'text-success-600' : 'text-danger-600'
              }`} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{reactorData.humidity}%</div>
            <div className="text-sm text-gray-500">Nem</div>
          </div>
        </div>
      </div>

      {/* Critical Warnings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">🚨 Kritik Uyarılar</h2>
        {criticalWarnings.length > 0 ? (
          <div className="space-y-4">
            {criticalWarnings.map((warning) => (
              <div key={warning.id} className="flex items-start space-x-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="font-medium text-red-900 mb-1">{warning.message}</div>
                  <div className="text-sm text-red-700">
                    {new Date(warning.timestamp).toLocaleString('tr-TR')}
                  </div>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  {warning.severity === 'high' ? 'YÜKSEK' : 'ORTA'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">✅</div>
            <div className="text-lg font-medium">Kritik uyarı bulunmuyor</div>
            <div className="text-sm">Tüm sistemler normal çalışıyor</div>
          </div>
        )}
      </div>

      {/* Device Status Summary */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">⚙️ Cihaz Durumu Özeti</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Fan className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-blue-900">{deviceSummary.fanActive}/{deviceSummary.fan}</div>
            <div className="text-sm text-blue-600">Fan Aktif</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-green-900">{deviceSummary.ventilationActive}/{deviceSummary.ventilation}</div>
            <div className="text-sm text-green-600">Havalandırma</div>
          </div>
          
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <Flame className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-orange-900">{deviceSummary.heaterActive}/{deviceSummary.heater}</div>
            <div className="text-sm text-orange-600">Isıtıcı</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Snowflake className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-purple-900">{deviceSummary.coolerActive}/{deviceSummary.cooler}</div>
            <div className="text-sm text-purple-600">Soğutucu</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview; 
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { co2Data, reactorData, filterEfficiency, deviceStatuses } from '../data/dummyData';
import { 
  Thermometer, 
  Droplets, 
  Activity,
  Sun,
  Fan,
  Snowflake,
  Zap,
  Flame
} from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Ana Dashboard</h1>
        <div className="text-sm text-gray-500">
          Son güncelleme: {new Date().toLocaleString('tr-TR')}
        </div>
      </div>

      {/* CO2 Level */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">CO₂ Seviyesi</h2>
          <div className="text-right">
            <div className={`text-4xl font-bold ${
              co2Data.current > 500 ? 'text-danger-600' : 
              co2Data.current > 450 ? 'text-warning-600' : 'text-success-600'
            }`}>
              {co2Data.current}
            </div>
            <div className="text-sm text-gray-500">ppm</div>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={co2Data.history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={(value) => new Date(value).getHours() + ':00'}
              fontSize={12}
            />
            <YAxis fontSize={12} />
            <Tooltip 
              labelFormatter={(value) => new Date(value).toLocaleString('tr-TR')}
              formatter={(value: number) => [value + ' ppm', 'CO₂']}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Reactor Values */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactorData.temperature}°C</div>
              <div className="text-sm text-gray-500">Sıcaklık</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactorData.ph}</div>
              <div className="text-sm text-gray-500">pH</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Droplets className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactorData.humidity}%</div>
              <div className="text-sm text-gray-500">Nem</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Sun className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactorData.light}%</div>
              <div className="text-sm text-gray-500">Işık</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Efficiency */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Filtre Verimliliği</h2>
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {filterEfficiency.current}%
            </div>
            <div className="text-sm text-gray-500">Mevcut</div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600">Hedef: {filterEfficiency.target}%</span>
              <span className={`font-medium ${
                filterEfficiency.status === 'critical' ? 'text-danger-600' : 
                filterEfficiency.status === 'warning' ? 'text-warning-600' : 'text-success-600'
              }`}>
                {filterEfficiency.status === 'critical' ? 'Kritik' : 
                 filterEfficiency.status === 'warning' ? 'Uyarı' : 'İyi'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-300 ${
                  filterEfficiency.status === 'critical' ? 'bg-danger-500' : 
                  filterEfficiency.status === 'warning' ? 'bg-warning-500' : 'bg-success-500'
                }`}
                style={{ width: `${filterEfficiency.current}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Device Statuses */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Cihaz Durumları</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {deviceStatuses.map((device) => {
            const getIcon = (type: string) => {
              switch (type) {
                case 'fan': return <Fan className="w-6 h-6" />;
                case 'cooler': return <Snowflake className="w-6 h-6" />;
                case 'heater': return <Flame className="w-6 h-6" />;
                case 'pump': return <Zap className="w-6 h-6" />;
                case 'valve': return <Activity className="w-6 h-6" />;
                default: return <Zap className="w-6 h-6" />;
              }
            };

            const getBgColor = (type: string) => {
              switch (type) {
                case 'fan': return 'bg-blue-100';
                case 'cooler': return 'bg-purple-100';
                case 'heater': return 'bg-orange-100';
                case 'pump': return 'bg-green-100';
                case 'valve': return 'bg-gray-100';
                default: return 'bg-gray-100';
              }
            };

            const getTextColor = (type: string) => {
              switch (type) {
                case 'fan': return 'text-blue-600';
                case 'cooler': return 'text-purple-600';
                case 'heater': return 'text-orange-600';
                case 'pump': return 'text-green-600';
                case 'valve': return 'text-gray-600';
                default: return 'text-gray-600';
              }
            };

            return (
              <div key={device.id} className="metric-card">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`w-10 h-10 ${getBgColor(device.type)} rounded-lg flex items-center justify-center`}>
                    {getIcon(device.type)}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{device.name}</div>
                    <div className="text-xs text-gray-500">{device.type}</div>
                  </div>
                </div>
                
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  device.status === 'on' ? 'status-on' : 'status-off'
                }`}>
                  {device.status === 'on' ? 'AÇIK' : 'KAPALI'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 
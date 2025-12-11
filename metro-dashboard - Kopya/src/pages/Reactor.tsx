import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { reactorData, deviceStatuses } from '../data/dummyData';
import { thingSpeakService } from '../services/thingspeakService';
import { 
  Thermometer, 
  Droplets, 
  Activity,
  Sun,
  Flame,
  Snowflake,
  Zap,
  Settings
} from 'lucide-react';
import { Switch } from '../components/ui/Switch';
import { getThresholdStatus, getThresholdColor } from '../lib/utils';

const Reactor: React.FC = () => {
  const [reactor, setReactor] = useState(reactorData);
  const [heaterDevices, setHeaterDevices] = useState(deviceStatuses.filter(d => d.type === 'heater'));
  const [coolerDevices, setCoolerDevices] = useState(deviceStatuses.filter(d => d.type === 'cooler'));
  const [currentReactorTemp, setCurrentReactorTemp] = useState<number>(25.5);
  const [temperatureHistory, setTemperatureHistory] = useState<Array<{timestamp: string, value: number}>>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time reactor data updates
      setReactor(prev => ({
        ...prev,
        temperature: Math.round((prev.temperature + (Math.random() - 0.5) * 2) * 10) / 10,
        ph: Math.round((prev.ph + (Math.random() - 0.5) * 0.2) * 10) / 10,
        humidity: Math.round((prev.humidity + (Math.random() - 0.5) * 3) * 10) / 10,
        light: Math.round((prev.light + (Math.random() - 0.5) * 5) * 10) / 10,
        timestamp: new Date().toISOString()
      }));
    }, 3000); // Update every 3 seconds

    // Fetch reactor temperature data from ThingSpeak
    const fetchReactorTempData = async () => {
      try {
        const [tempValue, historicalData] = await Promise.all([
          thingSpeakService.getCurrentReactorTemperature(),
          thingSpeakService.getHistoricalData('3064196', 24, 'field1')
        ]);
        setCurrentReactorTemp(tempValue);
        setTemperatureHistory(historicalData);
        console.log('Reactor temperature from ThingSpeak:', tempValue);
        console.log('Reactor historical data:', historicalData);
      } catch (error) {
        console.error('Error fetching reactor temperature data:', error);
      }
    };

    fetchReactorTempData();
    // Update every 15 seconds
    const tempInterval = setInterval(fetchReactorTempData, 15000);

    return () => {
      clearInterval(interval);
      clearInterval(tempInterval);
    };
  }, []);

  // Generate historical data for charts
  const generateHistoryData = (baseValue: number, variation: number) => {
    return Array.from({ length: 24 }, (_, i) => ({
      timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000).toISOString(),
      value: Math.round((baseValue + Math.sin(i / 3) * variation + (Math.random() - 0.5) * 2) * 10) / 10
    }));
  };

  const phHistory = generateHistoryData(reactor.ph, 0.3);
  const humidityHistory = generateHistoryData(reactor.humidity, 5);

  const handleHeaterToggle = (deviceId: string) => {
    setHeaterDevices(prev => prev.map(device => 
      device.id === deviceId 
        ? { ...device, status: device.status === 'on' ? 'off' : 'on' }
        : device
    ));
  };

  const handleCoolerToggle = (deviceId: string) => {
    setCoolerDevices(prev => prev.map(device => 
      device.id === deviceId 
        ? { ...device, status: device.status === 'on' ? 'off' : 'on' }
        : device
    ));
  };


  const getStatusColor = (status: string) => {
    return status === 'on' ? 'text-success-600' : 'text-gray-400';
  };

  const getStatusBgColor = (status: string) => {
    return status === 'on' ? 'bg-success-100' : 'bg-gray-100';
  };

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">⚗️ Reaktör</h1>
        <div className="text-sm text-gray-500">
          Son güncelleme: {new Date().toLocaleString('tr-TR')}
        </div>
      </div>

      {/* Reactor Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              getThresholdStatus(reactor.temperature, reactor.temperatureThreshold.min, reactor.temperatureThreshold.max) === 'normal' 
                ? 'bg-success-100' : 'bg-danger-100'
            }`}>
              <Thermometer className={`w-6 h-6 ${
                getThresholdStatus(reactor.temperature, reactor.temperatureThreshold.min, reactor.temperatureThreshold.max) === 'normal' 
                  ? 'text-success-600' : 'text-danger-600'
              }`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{currentReactorTemp}°C</div>
              <div className="text-sm text-gray-500">Sıcaklık</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full inline-block ${getThresholdColor(
            getThresholdStatus(reactor.temperature, reactor.temperatureThreshold.min, reactor.temperatureThreshold.max)
          )}`}>
            {getThresholdStatus(reactor.temperature, reactor.temperatureThreshold.min, reactor.temperatureThreshold.max) === 'normal' 
              ? 'Normal' : 
              getThresholdStatus(reactor.temperature, reactor.temperatureThreshold.min, reactor.temperatureThreshold.max) === 'below' 
                ? 'Düşük' : 'Yüksek'}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              getThresholdStatus(reactor.ph, reactor.phThreshold.min, reactor.phThreshold.max) === 'normal' 
                ? 'bg-success-100' : 'bg-danger-100'
            }`}>
              <Activity className={`w-6 h-6 ${
                getThresholdStatus(reactor.ph, reactor.phThreshold.min, reactor.phThreshold.max) === 'normal' 
                  ? 'text-success-600' : 'text-danger-600'
              }`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactor.ph}</div>
              <div className="text-sm text-gray-500">pH</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full inline-block ${getThresholdColor(
            getThresholdStatus(reactor.ph, reactor.phThreshold.min, reactor.phThreshold.max)
          )}`}>
            {getThresholdStatus(reactor.ph, reactor.phThreshold.min, reactor.phThreshold.max) === 'normal' 
              ? 'Normal' : 
              getThresholdStatus(reactor.ph, reactor.phThreshold.min, reactor.phThreshold.max) === 'below' 
                ? 'Düşük' : 'Yüksek'}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              getThresholdStatus(reactor.humidity, reactor.humidityThreshold.min, reactor.humidityThreshold.max) === 'normal' 
                ? 'bg-success-100' : 'bg-danger-100'
            }`}>
              <Droplets className={`w-6 h-6 ${
                getThresholdStatus(reactor.humidity, reactor.humidityThreshold.min, reactor.humidityThreshold.max) === 'normal' 
                  ? 'text-success-600' : 'text-danger-600'
              }`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactor.humidity}%</div>
              <div className="text-sm text-gray-500">Nem</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full inline-block ${getThresholdColor(
            getThresholdStatus(reactor.humidity, reactor.humidityThreshold.min, reactor.humidityThreshold.max)
          )}`}>
            {getThresholdStatus(reactor.humidity, reactor.humidityThreshold.min, reactor.humidityThreshold.max) === 'normal' 
              ? 'Normal' : 
              getThresholdStatus(reactor.humidity, reactor.humidityThreshold.min, reactor.humidityThreshold.max) === 'below' 
                ? 'Düşük' : 'Yüksek'}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Sun className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{reactor.light}%</div>
              <div className="text-sm text-gray-500">Işık</div>
            </div>
          </div>
          <div className="text-xs px-2 py-1 rounded-full inline-block bg-gray-100 text-gray-600">
            Normal
          </div>
        </div>
      </div>

      {/* Ortam Grafikleri */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Ortam</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Sıcaklık Trendi</h3>
            <div className="flex justify-center">
              <iframe 
                width="450" 
                height="260" 
                style={{border: "1px solid #cccccc"}} 
                src="https://thingspeak.com/channels/3064196/charts/1?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15"
                title="ThingSpeak Sıcaklık Grafiği"
              />
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Nem Trendi</h3>
            <div className="flex justify-center">
              <iframe 
                width="450" 
                height="260" 
                style={{border: "1px solid #cccccc"}} 
                src="https://thingspeak.com/channels/3064196/charts/2?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15"
                title="ThingSpeak Nem Grafiği"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Reaktör İçi Grafikleri */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Reaktör İçi</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Sıcaklık</h3>
            <div className="flex justify-center">
              <iframe 
                width="450" 
                height="260" 
                style={{border: "1px solid #cccccc"}} 
                src="https://thingspeak.com/channels/3064196/charts/3?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15"
                title="ThingSpeak Reaktör İçi Sıcaklık Grafiği"
              />
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Nem</h3>
            <div className="flex justify-center">
              <iframe 
                width="450" 
                height="260" 
                style={{border: "1px solid #cccccc"}} 
                src="https://thingspeak.com/channels/3064196/charts/2?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15"
                title="ThingSpeak Nem Grafiği"
              />
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">pH</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={phHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={(value) => new Date(value).getHours() + ':00'}
                  fontSize={12}
                />
                <YAxis fontSize={12} />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleString('tr-TR')}
                  formatter={(value: number) => [value, 'pH']}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Heater Status */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">🔥 Isıtıcı Durumu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {heaterDevices.map((heater) => (
            <div key={heater.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    heater.status === 'on' ? 'bg-orange-100' : 'bg-gray-100'
                  }`}>
                    <Flame className={`w-6 h-6 ${
                      heater.status === 'on' ? 'text-orange-600' : 'text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{heater.name}</div>
                    <div className="text-sm text-gray-500">
                      {heater.status === 'on' ? 'Aktif' : 'Pasif'}
                    </div>
                  </div>
                </div>
                <Switch
                  checked={heater.status === 'on'}
                  onCheckedChange={() => handleHeaterToggle(heater.id)}
                />
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Mod:</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    heater.autoMode ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {heater.autoMode ? 'Otomatik' : 'Manuel'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cooler Status */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">❄️ Soğutucu Durumu</h2>
        <div className="grid grid-cols-1 gap-6">
          {coolerDevices.slice(0, 1).map((cooler) => (
            <div key={cooler.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    cooler.status === 'on' ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    <Snowflake className={`w-6 h-6 ${
                      cooler.status === 'on' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{cooler.name}</div>
                    <div className="text-sm text-gray-500">
                      {cooler.status === 'on' ? 'Aktif' : 'Pasif'}
                    </div>
                  </div>
                </div>
                <Switch
                  checked={cooler.status === 'on'}
                  onCheckedChange={() => handleCoolerToggle(cooler.id)}
                />
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Mod:</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    cooler.autoMode ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {cooler.autoMode ? 'Otomatik' : 'Manuel'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* Threshold Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">⚙️ Eşik Değerleri</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Thermometer className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">Sıcaklık</span>
            </div>
            <div className="text-sm text-gray-600">
              Min: {reactor.temperatureThreshold.min}°C<br />
              Max: {reactor.temperatureThreshold.max}°C
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Activity className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">pH</span>
            </div>
            <div className="text-sm text-gray-600">
              Min: {reactor.phThreshold.min}<br />
              Max: {reactor.phThreshold.max}
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Droplets className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">Nem</span>
            </div>
            <div className="text-sm text-gray-600">
              Min: {reactor.humidityThreshold.min}%<br />
              Max: {reactor.humidityThreshold.max}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reactor; 
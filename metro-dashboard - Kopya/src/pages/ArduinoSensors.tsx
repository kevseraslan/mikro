import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { arduinoService, ArduinoSensorData, SensorHistory } from '../services/arduinoService';
import { 
  Thermometer, 
  Droplets, 
  Activity,
  Wifi,
  WifiOff,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';

const ArduinoSensors: React.FC = () => {
  const [sensorData, setSensorData] = useState<ArduinoSensorData>({
    temperature: 0,
    humidity: 0,
    gas: 0,
    timestamp: new Date().toISOString()
  });
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<{ [key: string]: SensorHistory[] }>({
    temperature: [],
    humidity: [],
    gas: []
  });

  useEffect(() => {
    // İlk veri yüklemesi
    loadSensorData();

    // Canlı veri güncellemesi için interval
    const interval = setInterval(() => {
      loadSensorData();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const loadSensorData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const data = await arduinoService.getAllSensors();
      setSensorData(data);
      setIsConnected(true);
      
      // Geçmiş verileri güncelle
      const newHistory = arduinoService.getAllHistory();
      setHistory(newHistory);
      
    } catch (err) {
      setError('Arduino bağlantısı kurulamadı. Simüle edilmiş veri kullanılıyor.');
      setIsConnected(false);
      
      // Simüle edilmiş veri
      const simulatedData: ArduinoSensorData = {
        temperature: Math.round((20 + Math.random() * 10) * 10) / 10,
        humidity: Math.round((40 + Math.random() * 30) * 10) / 10,
        gas: Math.round((100 + Math.random() * 200) * 10) / 10,
        timestamp: new Date().toISOString()
      };
      setSensorData(simulatedData);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getStatusColor = (value: number, min: number, max: number) => {
    if (value < min) return 'text-blue-600';
    if (value > max) return 'text-red-600';
    return 'text-green-600';
  };

  const getStatusBgColor = (value: number, min: number, max: number) => {
    if (value < min) return 'bg-blue-100';
    if (value > max) return 'bg-red-100';
    return 'bg-green-100';
  };

  return (
    <div className="p-6 space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h1 className="text-3xl font-bold text-gray-900">🔌 Arduino Sensörler</h1>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
            isConnected 
              ? 'bg-green-100 text-green-700' 
              : 'bg-yellow-100 text-yellow-700'
          }`}>
            {isConnected ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            <span>{isConnected ? 'Bağlı' : 'Simüle Modu'}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Son güncelleme: {formatTime(sensorData.timestamp)}
          </div>
          <button
            onClick={loadSensorData}
            disabled={isLoading}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Yenile</span>
          </button>
        </div>
      </div>

      {/* Hata Mesajı */}
      {error && (
        <div className="flex items-center space-x-2 p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <span className="text-yellow-800">{error}</span>
        </div>
      )}

      {/* Sensör Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sıcaklık */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              getStatusBgColor(sensorData.temperature, 15, 35)
            }`}>
              <Thermometer className={`w-6 h-6 ${
                getStatusColor(sensorData.temperature, 15, 35)
              }`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{sensorData.temperature}°C</div>
              <div className="text-sm text-gray-500">Sıcaklık</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full inline-block ${
            sensorData.temperature < 15 ? 'bg-blue-100 text-blue-700' :
            sensorData.temperature > 35 ? 'bg-red-100 text-red-700' :
            'bg-green-100 text-green-700'
          }`}>
            {sensorData.temperature < 15 ? 'Düşük' :
             sensorData.temperature > 35 ? 'Yüksek' : 'Normal'}
          </div>
        </div>

        {/* Nem */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              getStatusBgColor(sensorData.humidity, 30, 80)
            }`}>
              <Droplets className={`w-6 h-6 ${
                getStatusColor(sensorData.humidity, 30, 80)
              }`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{sensorData.humidity}%</div>
              <div className="text-sm text-gray-500">Nem</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full inline-block ${
            sensorData.humidity < 30 ? 'bg-blue-100 text-blue-700' :
            sensorData.humidity > 80 ? 'bg-red-100 text-red-700' :
            'bg-green-100 text-green-700'
          }`}>
            {sensorData.humidity < 30 ? 'Düşük' :
             sensorData.humidity > 80 ? 'Yüksek' : 'Normal'}
          </div>
        </div>

        {/* Gaz */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              getStatusBgColor(sensorData.gas, 0, 300)
            }`}>
              <Activity className={`w-6 h-6 ${
                getStatusColor(sensorData.gas, 0, 300)
              }`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{sensorData.gas}</div>
              <div className="text-sm text-gray-500">Gaz Seviyesi</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full inline-block ${
            sensorData.gas > 300 ? 'bg-red-100 text-red-700' :
            sensorData.gas > 150 ? 'bg-yellow-100 text-yellow-700' :
            'bg-green-100 text-green-700'
          }`}>
            {sensorData.gas > 300 ? 'Tehlikeli' :
             sensorData.gas > 150 ? 'Uyarı' : 'Normal'}
          </div>
        </div>
      </div>

      {/* Canlı Grafikler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sıcaklık Grafiği */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">🌡️ Sıcaklık Trendi</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={history.temperature}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="timestamp" 
                tickFormatter={(value) => formatTime(value)}
                fontSize={12}
              />
              <YAxis fontSize={12} />
              <Tooltip 
                labelFormatter={(value) => formatTime(value)}
                formatter={(value: number) => [value + '°C', 'Sıcaklık']}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#ef4444" 
                fill="#fef2f2"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Nem Grafiği */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">💧 Nem Trendi</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={history.humidity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="timestamp" 
                tickFormatter={(value) => formatTime(value)}
                fontSize={12}
              />
              <YAxis fontSize={12} />
              <Tooltip 
                labelFormatter={(value) => formatTime(value)}
                formatter={(value: number) => [value + '%', 'Nem']}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                fill="#eff6ff"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gaz Grafiği */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">⚠️ Gaz Seviyesi Trendi</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history.gas}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={(value) => formatTime(value)}
              fontSize={12}
            />
            <YAxis fontSize={12} />
            <Tooltip 
              labelFormatter={(value) => formatTime(value)}
              formatter={(value: number) => [value, 'Gaz Seviyesi']}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#f59e0b" 
              strokeWidth={3}
              dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2 }}
            />
            {/* Uyarı çizgisi */}
            <Line 
              type="monotone" 
              data={Array(history.gas.length).fill(0).map((_, i) => ({ 
                timestamp: history.gas[i]?.timestamp, 
                value: 300 
              }))}
              stroke="#dc2626" 
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Sistem Durumu */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">📊 Sistem Durumu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900">Bağlantı Durumu</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                isConnected 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {isConnected ? 'Aktif' : 'Simüle'}
              </span>
            </div>
            <div className="text-sm text-gray-600">
              {isConnected 
                ? 'Arduino sensörleri aktif olarak veri gönderiyor'
                : 'Arduino bağlantısı yok, simüle edilmiş veri kullanılıyor'
              }
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900">Güncelleme Sıklığı</span>
              <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                2 saniye
              </span>
            </div>
            <div className="text-sm text-gray-600">
              Sensör verileri her 2 saniyede bir güncelleniyor
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArduinoSensors;

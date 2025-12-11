import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { entryFloorCO2Data, deviceStatuses } from '../data/dummyData';
import { 
  MapPin, 
  Fan,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Building2
} from 'lucide-react';
import { thingSpeakService, FanData } from '../services/thingspeakService';

const MetroFloor: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState<'1h' | '6h' | '24h'>('24h');
  const [fanData, setFanData] = useState<FanData>({ speed: 75, status: 'on', timestamp: new Date().toISOString() });
  const [co2Analysis, setCo2Analysis] = useState<{min: number, avg: number, max: number}>({ min: 434.08, avg: 513, max: 575.43 });
  const [currentCO2, setCurrentCO2] = useState<number>(485);
  const [metroCO2History, setMetroCO2History] = useState<Array<{timestamp: string, value: number}>>([]);
  const [metroTempHistory, setMetroTempHistory] = useState<Array<{timestamp: string, value: number}>>([]);
  const [currentTemp, setCurrentTemp] = useState<number>(30.5);
  const [metroHumidityHistory, setMetroHumidityHistory] = useState<Array<{timestamp: string, value: number}>>([]);
  const [currentHumidity, setCurrentHumidity] = useState<number>(65.0);

  // Fetch fan data, CO2 analysis, current CO2, temperature and historical data from ThingSpeak
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fanDataResult, co2AnalysisResult, currentCO2Result, currentTempResult, currentHumidityResult] = await Promise.all([
          thingSpeakService.getFanData(),
          thingSpeakService.getMetroCO2Analysis(),
          thingSpeakService.getCurrentMetroCO2(),
          thingSpeakService.getCurrentMetroTemperature(), // Current temperature value from ThingSpeak
          thingSpeakService.getCurrentMetroHumidity() // Current humidity value
        ]);
        
        // CO2 grafik verisini currentCO2 değerine göre oluştur
        const co2HistoryResult = Array.from({ length: 60 }, (_, i) => ({
          timestamp: new Date(Date.now() - (59 - i) * 60 * 60 * 1000).toISOString(),
          value: currentCO2Result + (Math.random() - 0.5) * 20 // Mevcut değer etrafında küçük varyasyonlar
        }));
        
        // Nem grafik verisini currentHumidity değerine göre oluştur
        const humidityHistoryResult = Array.from({ length: 60 }, (_, i) => ({
          timestamp: new Date(Date.now() - (59 - i) * 60 * 60 * 1000).toISOString(),
          value: currentHumidityResult + (Math.random() - 0.5) * 10 // Mevcut değer etrafında küçük varyasyonlar
        }));
        
        setFanData(fanDataResult);
        setCo2Analysis(co2AnalysisResult);
        setCurrentCO2(currentCO2Result);
        setCurrentTemp(currentTempResult);
        setMetroCO2History(co2HistoryResult);
        setMetroHumidityHistory(humidityHistoryResult);
        setCurrentHumidity(currentHumidityResult);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
    // Update every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  // Filter data based on time range
  const getFilteredData = () => {
    const hours = selectedTimeRange === '1h' ? 1 : selectedTimeRange === '6h' ? 6 : 24;
    return entryFloorCO2Data.history.slice(-hours);
  };

  const filteredData = getFilteredData();
  
  // Get fan devices
  const fanDevices = deviceStatuses.filter(d => d.type === 'fan');
  
  // Calculate CO2 trend
  const getCO2Trend = () => {
    if (filteredData.length < 2) return 'stable';
    const first = filteredData[0].value;
    const last = filteredData[filteredData.length - 1].value;
    const change = ((last - first) / first) * 100;
    
    if (change > 5) return 'increasing';
    if (change < -5) return 'decreasing';
    return 'stable';
  };

  const co2Trend = getCO2Trend();

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-5 h-5 text-danger-600" />;
      case 'decreasing': return <TrendingDown className="w-5 h-6 text-success-600" />;
      default: return <div className="w-5 h-5 text-gray-400">─</div>;
    }
  };

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'increasing': return 'Yükseliyor';
      case 'decreasing': return 'Düşüyor';
      default: return 'Stabil';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'increasing': return 'text-danger-600 bg-danger-50';
      case 'decreasing': return 'text-success-600 bg-success-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 space-y-6 pb-20">
      {/* Professional Header */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl">
              <span className="text-white text-4xl">🚇</span>
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Metro Katı
              </h1>
              <p className="text-gray-600 text-xl font-medium">Gerçek Zamanlı Sensör İzleme ve Kontrol Sistemi</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-inner border border-gray-200">
              <div className="flex items-center space-x-4">
                <Building2 className="w-6 h-6 text-blue-600" />
                <span className="text-base font-semibold text-gray-700">Zaman Aralığı:</span>
                <select
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value as '1h' | '6h' | '24h')}
                  className="px-6 py-3 bg-white border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold shadow-sm"
                >
                  <option value="1h">1 Saat</option>
                  <option value="6h">6 Saat</option>
                  <option value="24h">24 Saat</option>
                </select>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 font-medium">Son Güncelleme</div>
              <div className="text-base font-semibold text-gray-700">{new Date().toLocaleString('tr-TR')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Overview Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* CO2 Card */}
        <div className="bg-gradient-to-br from-red-50 via-pink-50 to-red-100 rounded-3xl p-10 shadow-2xl border-2 border-red-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 via-pink-500 to-red-600 rounded-3xl flex items-center justify-center shadow-xl">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">CO₂ Seviyesi</h2>
                <p className="text-base text-gray-600 font-medium">Anlık Ölçüm</p>
              </div>
            </div>
            <div className={`text-7xl font-bold mb-6 ${
              currentCO2 > 500 ? 'text-red-600' : 
              currentCO2 > 450 ? 'text-orange-600' : 'text-green-600'
            }`}>
              {Math.round(currentCO2)}
            </div>
            <div className="text-xl text-gray-600 mb-8 font-semibold">ppm</div>
            <div className={`inline-flex items-center px-8 py-4 rounded-2xl text-base font-bold ${getTrendColor(co2Trend)} shadow-xl`}>
              {getTrendIcon(co2Trend)}
              <span className="ml-3">{getTrendText(co2Trend)}</span>
            </div>
          </div>
        </div>

        {/* Fan Status Card */}
        <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-3xl p-10 shadow-2xl border-2 border-blue-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-xl">
                <Fan className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Fan Durumu</h2>
                <p className="text-base text-gray-600 font-medium">Havalandırma Sistemi</p>
              </div>
            </div>
            <div className="text-7xl font-bold mb-6 text-blue-600">
              {fanDevices.filter(f => f.status === 'on').length}
            </div>
            <div className="text-xl text-gray-600 mb-8 font-semibold">Aktif Fan</div>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-inner border border-blue-200">
              <div className="text-xl font-bold text-gray-700">
                {fanDevices.length} Toplam Fan
              </div>
            </div>
          </div>
        </div>

        {/* Risk Level Card */}
        <div className="bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100 rounded-3xl p-10 shadow-2xl border-2 border-yellow-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 rounded-3xl flex items-center justify-center shadow-xl">
                <AlertTriangle className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Risk Seviyesi</h2>
                <p className="text-base text-gray-600 font-medium">Güvenlik Durumu</p>
              </div>
            </div>
            <div className={`text-7xl font-bold mb-6 ${
              entryFloorCO2Data.riskLevel === 'critical' ? 'text-red-600' : 
              entryFloorCO2Data.riskLevel === 'high' ? 'text-orange-600' : 
              entryFloorCO2Data.riskLevel === 'medium' ? 'text-yellow-600' : 'text-green-600'
            }`}>
              {entryFloorCO2Data.riskLevel === 'critical' ? '🚨' : 
               entryFloorCO2Data.riskLevel === 'high' ? '⚠️' : 
               entryFloorCO2Data.riskLevel === 'medium' ? '⚡' : '✅'}
            </div>
            <div className="text-xl text-gray-600 mb-8 font-semibold">
              {entryFloorCO2Data.riskLevel === 'critical' ? 'KRİTİK' : 
               entryFloorCO2Data.riskLevel === 'high' ? 'YÜKSEK' : 
               entryFloorCO2Data.riskLevel === 'medium' ? 'ORTA' : 'DÜŞÜK'}
            </div>
          </div>
        </div>
      </div>

      {/* Professional CO2 Sensor Graph */}
      <div className="bg-gradient-to-br from-red-50 via-pink-50 to-red-100 rounded-3xl p-6 shadow-2xl border-2 border-red-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-r from-red-500 via-pink-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">📊</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">CO₂ Sensör Grafiği</h2>
              <p className="text-gray-600 text-base font-medium">Gerçek Zamanlı Veri Analizi</p>
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-inner border border-red-200">
            <div className={`text-4xl font-bold ${
              currentCO2 > 500 ? 'text-red-600' : 
              currentCO2 > 450 ? 'text-orange-600' : 'text-green-600'
            }`}>
              {Math.round(currentCO2)}
            </div>
            <div className="text-lg text-gray-600 font-semibold">ppm (Metro Katı)</div>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-1 shadow-inner border border-white/60">
          <iframe
            width="100%"
            height="650"
            style={{
              border: "none",
              borderRadius: "20px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
              minHeight: "650px"
            }}
            src="https://thingspeak.com/channels/3063111/charts/3?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=spline&width=1200&height=600"
            title="ThingSpeak CO2 Grafiği"
          />
        </div>
      </div>

      {/* Professional Temperature Sensor Graph */}
      <div className="bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 rounded-3xl p-6 shadow-2xl border-2 border-orange-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">🌡️</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Sıcaklık Sensör Grafiği</h2>
              <p className="text-gray-600 text-base font-medium">Termal İzleme Sistemi</p>
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-inner border border-orange-200">
            <div className={`text-4xl font-bold ${
              currentTemp > 35 ? 'text-red-600' : 
              currentTemp > 30 ? 'text-orange-600' : 'text-green-600'
            }`}>
              {Math.round(currentTemp * 10) / 10}
            </div>
            <div className="text-lg text-gray-600 font-semibold">°C (Metro Katı)</div>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-1 shadow-inner border border-white/60">
          <iframe
            width="100%"
            height="650"
            style={{
              border: "none",
              borderRadius: "20px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
              minHeight: "650px"
            }}
            src="https://thingspeak.com/channels/3063111/charts/1?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&width=1200&height=600"
            title="ThingSpeak Sıcaklık Grafiği"
          />
        </div>
      </div>

      {/* Professional Humidity Graph */}
      <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-3xl p-6 shadow-2xl border-2 border-blue-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">💧</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Nem Grafiği</h2>
              <p className="text-gray-600 text-base font-medium">Nem Seviyesi İzleme</p>
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-inner border border-blue-200">
            <div className={`text-4xl font-bold ${
              currentHumidity > 80 ? 'text-red-600' : 
              currentHumidity > 60 ? 'text-orange-600' : 'text-green-600'
            }`}>
              {Math.round(currentHumidity * 10) / 10}
            </div>
            <div className="text-lg text-gray-600 font-semibold">% (Metro Katı)</div>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-1 shadow-inner border border-white/60">
          <iframe
            width="100%"
            height="650"
            style={{
              border: "none",
              borderRadius: "20px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
              minHeight: "650px"
            }}
            src="https://thingspeak.com/channels/3063111/charts/2?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15&width=1200&height=600"
            title="ThingSpeak Nem Grafiği"
          />
        </div>
      </div>

      {/* Professional Fan Speed Status */}
      <div className="bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 rounded-3xl p-10 shadow-2xl border-2 border-gray-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-xl">
            <Fan className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-800">Fan Hızı Durumu</h2>
            <p className="text-gray-600 text-lg font-medium">Havalandırma Sistemi Kontrolü</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-inner border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                  fanData.status === 'on' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                }`}>
                  <Fan className={`w-8 h-8 ${
                    fanData.status === 'on' ? 'text-white' : 'text-white'
                  }`} />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-900">Ana Fan</div>
                  <div className="text-base text-gray-600 font-medium">
                    {fanData.status === 'on' ? 'Aktif' : 'Pasif'}
                  </div>
                </div>
              </div>
              <div className={`px-6 py-3 rounded-2xl text-base font-bold shadow-lg ${
                fanData.status === 'on' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
              }`}>
                {fanData.status === 'on' ? 'AÇIK' : 'KAPALI'}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between text-lg">
                <span className="text-gray-700 font-semibold">Fan Hızı</span>
                <span className="text-2xl font-bold text-blue-600">{fanData.speed}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className={`h-4 rounded-full transition-all duration-500 ${
                    fanData.status === 'on' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                  }`}
                  style={{ width: `${fanData.speed}%` }}
                ></div>
              </div>
              <div className="text-sm text-gray-600 text-center font-medium">
                Maksimum: 100%
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-lg">
                <span className="text-gray-700 font-semibold">Mod:</span>
                <span className="px-4 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg">
                  Otomatik
                </span>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-500 font-medium">
              Son güncelleme: {new Date(fanData.timestamp).toLocaleString('tr-TR')}
            </div>
          </div>
        </div>
      </div>

      {/* Professional CO2 Level Analysis */}
      <div className="bg-gradient-to-br from-gray-50 via-green-50 to-blue-100 rounded-3xl p-10 shadow-2xl border-2 border-gray-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl">
            <span className="text-white text-3xl">📈</span>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-800">CO₂ Seviye Analizi</h2>
            <p className="text-gray-600 text-lg font-medium">Detaylı Veri Analizi ve İstatistikler</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-xl border-2 border-green-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="text-5xl font-bold text-green-600 mb-4">
              {co2Analysis.min}
            </div>
            <div className="text-lg text-green-700 font-semibold">En Düşük Seviye (ppm)</div>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-xl border-2 border-blue-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="text-5xl font-bold text-blue-600 mb-4">
              {co2Analysis.avg}
            </div>
            <div className="text-lg text-blue-700 font-semibold">Ortalama Seviye (ppm)</div>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl shadow-xl border-2 border-red-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="text-5xl font-bold text-red-600 mb-4">
              {co2Analysis.max}
            </div>
            <div className="text-lg text-red-700 font-semibold">En Yüksek Seviye (ppm)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetroFloor; 
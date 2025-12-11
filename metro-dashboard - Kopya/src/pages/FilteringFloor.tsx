import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { filterEfficiency, riskPanelData, deviceStatuses, filteringFloorCO2Data } from '../data/dummyData';
import { thingSpeakService } from '../services/thingspeakService';
import { 
  AlertTriangle, 
  Gauge, 
  Zap, 
  BellRing, 
  Siren, 
  Leaf,
  TrendingUp,
  TrendingDown,
  Clock,
  Filter,
  Thermometer,
  Droplets
} from 'lucide-react';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/AlertDialog';
import { getRiskLevelColor } from '../lib/utils';

const FilteringFloor: React.FC = () => {
  // State'ler
  const [selectedTimeRange, setSelectedTimeRange] = useState<'1h' | '6h' | '24h'>('24h');
  const [filterEff, setFilterEff] = useState(filterEfficiency);
  const [emergencyVentilationStatus, setEmergencyVentilationStatus] = useState(false);
  const [alarmActive, setAlarmActive] = useState(false);
  const [currentCO2, setCurrentCO2] = useState<number>(450);
  
  // CO2 veri geçmişi
  const [co2History, setCo2History] = useState<Array<{timestamp: string, value: number}>>(
    Array.from({ length: 24 }, (_, i) => ({
      timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000).toISOString(),
      value: 450 + Math.random() * 100
    }))
  );
  
  // CO2 analizini hesapla
  const co2Analysis = {
    min: Math.min(...co2History.map(d => d.value)),
    avg: co2History.reduce((a, b) => a + b.value, 0) / co2History.length,
    max: Math.max(...co2History.map(d => d.value))
  };
  
  // Risk seviyesini hesapla
  const getRiskLevel = (co2: number) => {
    if (co2 > 550) return 'critical';
    if (co2 > 500) return 'high';
    if (co2 > 450) return 'medium';
    return 'low';
  };
  
  const riskLevel = getRiskLevel(currentCO2);
  
  // Zaman aralığına göre filtreleme
  const getFilteredData = () => {
    const hours = selectedTimeRange === '1h' ? 1 : selectedTimeRange === '6h' ? 6 : 24;
    return co2History.slice(-hours);
  };
  
  const filteredData = getFilteredData();
  
  // CO2 eğilimini hesapla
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
  
  // Eğilim ikonunu al
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-5 h-5 text-red-600" />;
      case 'decreasing': return <TrendingDown className="w-5 h-5 text-green-600" />;
      default: return <div className="w-5 h-5 text-gray-400">─</div>;
    }
  };
  
  // Eğilim metnini al
  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'increasing': return 'Yükseliyor';
      case 'decreasing': return 'Düşüyor';
      default: return 'Sabit';
    }
  };
  
  // X ekseni için zaman formatı
  const formatXAxis = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.getHours() + ':' + date.getMinutes().toString().padStart(2, '0');
  };

  // Zaten yukarıda tanımlanmıştı, bu yüzden bu kısmı siliyoruz

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time data updates
      const newCO2Value = 480 + Math.random() * 120 + Math.sin(Date.now() / 10000000) * 40;
      const newTimestamp = new Date().toISOString();
      
      setCurrentCO2(prev => newCO2Value);
      setCo2History(prev => [...prev.slice(1), { timestamp: newTimestamp, value: newCO2Value }]);
      
      // Update analysis
      const newHistory = [...co2History.slice(1), { timestamp: newTimestamp, value: newCO2Value }];
      setCo2Analysis({
        min: Math.min(...newHistory.map(d => d.value)),
        avg: newHistory.reduce((a, b) => a + b.value, 0) / newHistory.length,
        max: Math.max(...newHistory.map(d => d.value))
      });

      // Update filter efficiency
      setFilterEff(prev => ({
        ...prev,
        current: Math.min(95, Math.max(80, prev.current + (Math.random() - 0.5) * 2))
      }));
      
      // Update risk panel
      setRiskPanel(prev => {
        let newRiskLevel: typeof prev.riskLevel = 'low';
        if (newCO2Value > 550) newRiskLevel = 'critical';
        else if (newCO2Value > 500) newRiskLevel = 'high';
        else if (newCO2Value > 450) newRiskLevel = 'medium';

        const newAlarmActive = newRiskLevel === 'critical';

        return {
          ...prev,
          co2Level: newCo2Level,
          riskLevel: newRiskLevel,
          alarmActive: newAlarmActive,
          lastUpdate: new Date().toISOString()
        };
      });
    }, 5000); // Update every 5 seconds

    // Fetch CO2 data from ThingSpeak
    const fetchCO2Data = async () => {
      try {
        const co2Value = await thingSpeakService.getCurrentFilteringCO2();
        setCurrentCO2(co2Value);
        console.log('CO2 value from ThingSpeak:', co2Value);
      } catch (error) {
        console.error('Error fetching CO2 data:', error);
      }
    };

    fetchCO2Data();
    // Update every 15 seconds
    const co2Interval = setInterval(fetchCO2Data, 15000);

    return () => {
      clearInterval(interval);
      clearInterval(co2Interval);
    };
  }, []);

  const handleEmergencyVentilation = () => {
    setEmergencyVentilationStatus(true);
    setAlarmActive(false); // Turn off alarm when emergency ventilation is activated
    // Simulate API call to activate ventilation
    console.log("Acil havalandırma sistemi devreye alındı!");
    setTimeout(() => {
      setEmergencyVentilationStatus(false);
      console.log("Acil havalandırma sistemi kapatıldı.");
    }, 30000); // Deactivate after 30 seconds
  };

  const getRiskProgressColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-success-500';
      case 'medium': return 'bg-warning-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-danger-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskProgressValue = (level: string) => {
    switch (level) {
      case 'low': return 25;
      case 'medium': return 50;
      case 'high': return 75;
      case 'critical': return 100;
      default: return 0;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-100 p-6">
      {/* Üst Bilgi ve Zaman Seçici */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Filtreleme Katı</h1>
          <p className="text-gray-600">Hava kalitesi ve filtre performansı izleme paneli</p>
        </div>
        <div className="flex space-x-2 bg-white/80 rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setSelectedTimeRange('1h')}
            className={`px-4 py-2 text-sm rounded-md transition-colors ${
              selectedTimeRange === '1h' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Clock className="inline-block w-4 h-4 mr-1" />
            1s
          </button>
          <button
            onClick={() => setSelectedTimeRange('6h')}
            className={`px-4 py-2 text-sm rounded-md transition-colors ${
              selectedTimeRange === '6h' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Clock className="inline-block w-4 h-4 mr-1" />
            6s
          </button>
          <button
            onClick={() => setSelectedTimeRange('24h')}
            className={`px-4 py-2 text-sm rounded-md transition-colors ${
              selectedTimeRange === '24h' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Clock className="inline-block w-4 h-4 mr-1" />
            24s
          </button>
        </div>
      </div>

      {/* İstatistik Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* CO2 Kartı */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">CO₂ Seviyesi</p>
              <div className="flex items-baseline mt-1">
                <span className="text-3xl font-bold text-gray-900">{Math.round(currentCO2)}</span>
                <span className="ml-2 text-sm text-gray-500">ppm</span>
                <div className="ml-2">
                  {getTrendIcon(co2Trend)}
                </div>
              </div>
              <p className={`mt-2 text-sm font-medium ${
                currentCO2 > 500 ? 'text-red-600' : 'text-green-600'
              }`}>
                {currentCO2 > 500 ? 'Yüksek Seviye' : 'Normal Seviye'}
              </p>
            </div>
            <div className="p-3 rounded-full bg-blue-50">
              <Filter className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Sıcaklık Kartı */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Sıcaklık</p>
              <div className="flex items-baseline mt-1">
                <span className="text-3xl font-bold text-gray-900">24.5</span>
                <span className="ml-2 text-sm text-gray-500">°C</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">İdeal: 20-25°C</p>
            </div>
            <div className="p-3 rounded-full bg-orange-50">
              <Thermometer className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Nem Kartı */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Nem Oranı</p>
              <div className="flex items-baseline mt-1">
                <span className="text-3xl font-bold text-gray-900">65</span>
                <span className="ml-2 text-sm text-gray-500">%</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">İdeal: 40-60%</p>
            </div>
            <div className="p-3 rounded-full bg-cyan-50">
              <Droplets className="w-6 h-6 text-cyan-600" />
            </div>
          </div>
        </div>

        {/* Filtre Verimliliği Kartı */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Filtre Verimliliği</p>
              <div className="flex items-baseline mt-1">
                <span className="text-3xl font-bold text-gray-900">{filterEff.current.toFixed(1)}</span>
                <span className="ml-2 text-sm text-gray-500">%</span>
              </div>
              <p className={`mt-2 text-sm font-medium ${
                filterEff.status === 'good' ? 'text-green-600' : 
                filterEff.status === 'warning' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {filterEff.status === 'good' ? 'İyi' : filterEff.status === 'warning' ? 'Uyarı' : 'Kritik'}
              </p>
            </div>
            <div className="p-3 rounded-full bg-green-50">
              <Gauge className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* CO2 Grafiği */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">CO₂ Seviyesi (ppm)</h2>
          <div className="flex items-center">
            <div className="flex items-center mr-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
              <span className="text-sm text-gray-600">CO₂ Seviyesi</span>
            </div>
            <div className="h-4 border-l border-gray-300 mx-2"></div>
            <div className="flex items-center">
              <div className="w-3 h-0.5 bg-red-500 mr-1"></div>
              <span className="text-sm text-gray-600">Kritik Eşik (500ppm)</span>
            </div>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="timestamp" 
                tickFormatter={formatXAxis}
                tick={{ fontSize: 12 }}
                tickMargin={10}
              />
              <YAxis 
                domain={[400, 600]}
                tickCount={5}
                tick={{ fontSize: 12 }}
                tickMargin={10}
              />
              <Tooltip 
                labelFormatter={(value) => `Saat: ${new Date(value).toLocaleTimeString()}`}
                formatter={(value) => [`${value} ppm`, 'CO₂ Seviyesi']}
                labelStyle={{ color: '#666' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 6, stroke: '#1d4ed8', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey={() => 500} 
                stroke="#ef4444" 
                strokeWidth={1} 
                strokeDasharray="5 5"
                dot={false}
                name="Kritik Eşik"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Professional Overview Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* CO2 Card */}
        <div className="bg-gradient-to-br from-red-50 via-pink-50 to-red-100 rounded-3xl p-10 shadow-2xl border-2 border-red-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 via-pink-500 to-red-600 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-white text-3xl">💨</span>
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
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-inner border border-red-200">
              <div className="text-xl font-bold text-gray-700">
                Filtreleme Katı
              </div>
            </div>
          </div>
        </div>

        {/* Filter Efficiency Card */}
        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 rounded-3xl p-10 shadow-2xl border-2 border-green-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-white text-3xl">🌀</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Filtre Verimliliği</h2>
                <p className="text-base text-gray-600 font-medium">Hedefe Göre Durum</p>
              </div>
            </div>
            <div className="text-7xl font-bold mb-6 text-green-600">
              {filterEff.current.toFixed(1)}%
            </div>
            <div className="text-xl text-gray-600 mb-8 font-semibold">
              Hedef: {filterEff.target}%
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
              riskPanel.riskLevel === 'critical' ? 'text-red-600' : 
              riskPanel.riskLevel === 'high' ? 'text-orange-600' : 
              riskPanel.riskLevel === 'medium' ? 'text-yellow-600' : 'text-green-600'
            }`}>
              {riskPanel.riskLevel === 'critical' ? '🚨' : 
               riskPanel.riskLevel === 'high' ? '⚠️' : 
               riskPanel.riskLevel === 'medium' ? '⚡' : '✅'}
            </div>
            <div className="text-xl text-gray-600 mb-8 font-semibold">
              {riskPanel.riskLevel === 'critical' ? 'KRİTİK' : 
               riskPanel.riskLevel === 'high' ? 'YÜKSEK' : 
               riskPanel.riskLevel === 'medium' ? 'ORTA' : 'DÜŞÜK'}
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
            <div className="text-lg text-gray-600 font-semibold">ppm (Filtreleme Katı)</div>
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
            src="https://thingspeak.com/channels/3062490/charts/3?bgcolor=%23fef2f2&color=%23dc2626&dynamic=true&results=60&type=line&update=15"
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
            <div className="text-4xl font-bold text-orange-600">
              30.7
            </div>
            <div className="text-lg text-gray-600 font-semibold">°C (Filtreleme Katı)</div>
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
            src="https://thingspeak.com/channels/3064196/charts/3?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15"
            title="ThingSpeak Reaktör İçi Sıcaklık Grafiği"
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
            <div className="text-4xl font-bold text-blue-600">
              25.0
            </div>
            <div className="text-lg text-gray-600 font-semibold">% (Filtreleme Katı)</div>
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
            src="https://thingspeak.com/channels/3062490/charts/2?bgcolor=%23f0fdf4&color=%23dc2626&dynamic=true&results=60&type=line"
            title="ThingSpeak Nem Grafiği"
          />
        </div>
      </div>

      {/* Professional Risk Management Panel */}
      <div className="bg-gradient-to-br from-gray-50 via-red-50 to-orange-100 rounded-3xl p-10 shadow-2xl border-2 border-gray-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-600 rounded-3xl flex items-center justify-center shadow-xl">
            <AlertTriangle className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-800">Risk Yönetim Paneli</h2>
            <p className="text-gray-600 text-lg font-medium">Güvenlik ve Acil Durum Kontrolü</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-inner border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Risk Seviyesi</h3>
              {alarmActive && (
                <div className="flex items-center space-x-2 animate-pulse">
                  <BellRing className="w-8 h-8 text-red-600" />
                  <span className="text-xl font-bold text-red-600">ALARM!</span>
                </div>
              )}
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between text-lg">
                <span className="text-gray-700 font-semibold">Mevcut Risk:</span>
                <span className={`px-6 py-3 rounded-2xl text-lg font-bold ${getRiskLevelColor(riskPanel.riskLevel)}`}>
                  {riskPanel.riskLevel.toUpperCase()}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-6">
                <div
                  className={`h-6 rounded-full transition-all duration-500 ${getRiskProgressColor(riskPanel.riskLevel)}`}
                  style={{ width: `${getRiskProgressValue(riskPanel.riskLevel)}%` }}
                ></div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-2xl font-bold text-gray-800">{riskPanel.co2Level}</div>
                  <div className="text-sm text-gray-600">CO₂ (ppm)</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-2xl font-bold text-gray-800">{riskPanel.filterEfficiency.toFixed(1)}%</div>
                  <div className="text-sm text-gray-600">Filtre Verimi</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-inner border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Acil Durum Kontrolü</h3>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button
                  className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl hover:from-red-600 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl font-bold text-lg"
                  disabled={emergencyVentilationStatus}
                >
                  <Siren className="w-6 h-6" />
                  <span>Acil Havalandırma Başlat</span>
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Acil Durum Onayı</AlertDialogTitle>
                  <AlertDialogDescription>
                    Acil havalandırma sistemini başlatmak üzeresiniz. Bu işlem yüksek enerji tüketimine neden olabilir. Emin misiniz?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>İptal</AlertDialogCancel>
                  <AlertDialogAction onClick={handleEmergencyVentilation}>Başlat</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            {emergencyVentilationStatus && (
              <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl text-blue-800 text-lg flex items-center space-x-3">
                <Zap className="w-6 h-6" />
                <span className="font-semibold">Acil Havalandırma Sistemi Aktif!</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Professional Ventilation Status */}
      <div className="bg-gradient-to-br from-gray-50 via-green-50 to-blue-100 rounded-3xl p-10 shadow-2xl border-2 border-gray-200 hover:shadow-3xl transition-all duration-500">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 via-blue-500 to-cyan-600 rounded-3xl flex items-center justify-center shadow-xl">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-800">Havalandırma Durumu</h2>
            <p className="text-gray-600 text-lg font-medium">Sistem Kontrolü ve İzleme</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {deviceStatuses.filter(d => d.type === 'ventilation').map(device => (
            <div key={device.id} className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-inner border border-gray-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    device.status === 'on' ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                  }`}>
                    <Leaf className={`w-8 h-8 ${
                      device.status === 'on' ? 'text-white' : 'text-white'
                    }`} />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-900">{device.name}</div>
                    <div className="text-base text-gray-600 font-medium">
                      {device.status === 'on' ? 'Aktif' : 'Pasif'}
                    </div>
                  </div>
                </div>
                <div className={`px-6 py-3 rounded-2xl text-base font-bold shadow-lg ${
                  device.status === 'on' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
                }`}>
                  {device.status === 'on' ? 'AÇIK' : 'KAPALI'}
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between text-lg">
                  <span className="text-gray-700 font-semibold">Mod:</span>
                  <span className={`px-4 py-2 rounded-xl text-sm font-bold ${
                    device.autoMode ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
                  }`}>
                    {device.autoMode ? 'Otomatik' : 'Manuel'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilteringFloor; 
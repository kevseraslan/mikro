import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  AlertCircle,
  CheckCircle,
  XCircle,
  Zap,
  Thermometer,
  Droplets,
  Activity,
  Building2,
  Filter,
  FlaskConical,
  Bell,
  BellOff,
  Settings,
  Gauge,
  Target,
  BarChart3,
  Leaf,
  Sun,
  Sprout
} from 'lucide-react';
import { predictions, reactorData } from '../data/dummyData';
import { getRiskLevelColor } from '../lib/utils';

const Predictions: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1h' | '6h' | '24h' | '7d'>('1h');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      // This would normally fetch real-time data
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'medium': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'low': return <CheckCircle className="w-5 h-5 text-green-600" />;
      default: return <AlertCircle className="w-5 h-5 text-blue-600" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-blue-200 bg-blue-50';
    }
  };

  const getPredictionTypeIcon = (type: string) => {
    switch (type) {
      case 'critical': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'info': return <CheckCircle className="w-5 h-5 text-green-600" />;
      default: return <AlertCircle className="w-5 h-5 text-blue-600" />;
    }
  };

  const getPredictionTypeColor = (type: string) => {
    switch (type) {
      case 'critical': return 'text-red-700 bg-red-100 border-red-200';
      case 'warning': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'info': return 'text-green-700 bg-green-100 border-green-200';
      default: return 'text-blue-700 bg-blue-100 border-blue-200';
    }
  };

  // Generate reactor-specific AI predictions including biomass
  const generateReactorPredictions = () => {
    const reactorPredictions = [
      {
        id: 'reactor-1',
        type: 'warning' as const,
        message: `Reaktör sıcaklığı ${reactorData.temperature}°C - 2 saat içinde ${reactorData.temperature + 3}°C'ye yükselebilir`,
        timestamp: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        severity: 'medium' as const,
        probability: 85,
        action: 'Soğutucu sistemini kontrol edin',
        parameter: 'temperature',
        currentValue: reactorData.temperature,
        predictedValue: reactorData.temperature + 3,
        unit: '°C'
      },
      {
        id: 'reactor-2',
        type: 'info' as const,
        message: `pH değeri ${reactorData.ph} - Stabil aralıkta, reaksiyon verimliliği %92`,
        timestamp: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
        severity: 'low' as const,
        probability: 92,
        action: 'Mevcut pH ayarlarını koruyun',
        parameter: 'ph',
        currentValue: reactorData.ph,
        predictedValue: reactorData.ph + 0.1,
        unit: ''
      },
      {
        id: 'reactor-3',
        type: 'critical' as const,
        message: `Nem seviyesi ${reactorData.humidity}% - Kritik eşik aşıldı, reaksiyon verimliliği düşebilir`,
        timestamp: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
        severity: 'high' as const,
        probability: 78,
        action: 'Nem kontrol sistemini devreye alın',
        parameter: 'humidity',
        currentValue: reactorData.humidity,
        predictedValue: reactorData.humidity + 5,
        unit: '%'
      },
      {
        id: 'reactor-4',
        type: 'warning' as const,
        message: `Kimyasal reaksiyon hızı yavaşlıyor - Katalizör aktivitesi %15 azaldı`,
        timestamp: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
        severity: 'medium' as const,
        probability: 67,
        action: 'Katalizör durumunu kontrol edin',
        parameter: 'catalyst',
        currentValue: 85,
        predictedValue: 70,
        unit: '%'
      },
      {
        id: 'reactor-5',
        type: 'info' as const,
        message: `Biyokütle üretim hızı optimal - 24 saat içinde %12 artış bekleniyor`,
        timestamp: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        severity: 'low' as const,
        probability: 88,
        action: 'Büyüme koşullarını koruyun',
        parameter: 'biomass',
        currentValue: 78,
        predictedValue: 87,
        unit: '%'
      },
      {
        id: 'reactor-6',
        type: 'warning' as const,
        message: `Biyokütle verimliliği %78 - Besin maddesi konsantrasyonu düşük`,
        timestamp: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
        severity: 'medium' as const,
        probability: 73,
        action: 'Besin maddesi takviyesi yapın',
        parameter: 'nutrients',
        currentValue: 78,
        predictedValue: 85,
        unit: '%'
      }
    ];

    return reactorPredictions;
  };

  const reactorPredictions = generateReactorPredictions();

  const getEfficiencyStatus = (efficiency: number) => {
    if (efficiency >= 90) return { status: 'Mükemmel', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (efficiency >= 80) return { status: 'İyi', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (efficiency >= 70) return { status: 'Orta', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { status: 'Düşük', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const getParameterIcon = (parameter: string) => {
    switch (parameter) {
      case 'temperature': return <Thermometer className="w-5 h-5" />;
      case 'ph': return <Activity className="w-5 h-5" />;
      case 'humidity': return <Droplets className="w-5 h-5" />;
      case 'catalyst': return <FlaskConical className="w-5 h-5" />;
      case 'biomass': return <Sprout className="w-5 h-5" />;
      case 'nutrients': return <Leaf className="w-5 h-5" />;
      default: return <Gauge className="w-5 h-5" />;
    }
  };

  const getParameterColor = (parameter: string) => {
    switch (parameter) {
      case 'temperature': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'ph': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'humidity': return 'text-green-600 bg-green-100 border-green-200';
      case 'catalyst': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'biomass': return 'text-emerald-600 bg-emerald-100 border-emerald-200';
      case 'nutrients': return 'text-teal-600 bg-teal-100 border-teal-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">⚗️ Reaktör Tahminleri</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              notificationsEnabled 
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-gray-600 text-white hover:bg-gray-700'
            }`}
          >
            {notificationsEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            <span>{notificationsEnabled ? 'Bildirimler Açık' : 'Bildirimler Kapalı'}</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Settings className="w-4 h-4" />
            <span>Ayarlar</span>
          </button>
        </div>
      </div>

      {/* Timeframe Selection */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Tahmin Zaman Aralığı</h2>
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-500">Zaman:</span>
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value as '1h' | '6h' | '24h' | '7d')}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="1h">1 Saat</option>
              <option value="6h">6 Saat</option>
              <option value="24h">24 Saat</option>
              <option value="7d">7 Gün</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { value: '1h', label: '1 Saat', icon: Clock, color: 'bg-blue-100 text-blue-700' },
            { value: '6h', label: '6 Saat', icon: Clock, color: 'bg-green-100 text-green-700' },
            { value: '24h', label: '24 Saat', icon: Clock, color: 'bg-orange-100 text-orange-700' },
            { value: '7d', label: '7 Gün', icon: Clock, color: 'bg-purple-100 text-purple-700' }
          ].map((timeframe) => (
            <div
              key={timeframe.value}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedTimeframe === timeframe.value 
                  ? 'border-primary-500 bg-primary-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedTimeframe(timeframe.value as '1h' | '6h' | '24h' | '7d')}
            >
              <div className="flex items-center space-x-3">
                <timeframe.icon className="w-6 h-6" />
                <span className="font-medium">{timeframe.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reactor Efficiency Overview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">📊 Reaktör Verimlilik Özeti</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Gauge className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-1">92%</div>
            <div className="text-sm text-blue-700">Genel Verimlilik</div>
          </div>
          
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Thermometer className="w-8 h-8 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-orange-600 mb-1">{reactorData.temperature}°C</div>
            <div className="text-sm text-orange-700">Sıcaklık</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Activity className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-green-600 mb-1">{reactorData.ph}</div>
            <div className="text-sm text-green-700">pH Değeri</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Droplets className="w-8 h-8 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-purple-600 mb-1">{reactorData.humidity}%</div>
            <div className="text-sm text-purple-700">Nem Oranı</div>
          </div>
        </div>

        {/* Efficiency Status */}
        <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-blue-50 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900 mb-1">Verimlilik Durumu</h3>
              <p className="text-sm text-gray-600">
                Reaktör performansı {getEfficiencyStatus(92).status.toLowerCase()} seviyede
              </p>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${getEfficiencyStatus(92).color}`}>
                92%
              </div>
              <div className="text-sm text-gray-600">Hedef: 95%</div>
            </div>
          </div>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-3">
            <div 
              className="h-3 rounded-full transition-all duration-300 bg-green-500"
              style={{ width: '92%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Biomass Efficiency Overview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">🌱 Biyokütle Verimlilik Özeti</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="text-center p-4 bg-emerald-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Sprout className="w-8 h-8 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-600 mb-1">78%</div>
            <div className="text-sm text-emerald-700">Biyokütle Üretimi</div>
          </div>
          
          <div className="text-center p-4 bg-teal-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Leaf className="w-8 h-8 text-teal-600" />
            </div>
            <div className="text-2xl font-bold text-teal-600 mb-1">85%</div>
            <div className="text-sm text-teal-700">Besin Verimliliği</div>
          </div>
          
          <div className="text-center p-4 bg-amber-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Sun className="w-8 h-8 text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-amber-600 mb-1">92%</div>
            <div className="text-sm text-amber-700">Işık Verimliliği</div>
          </div>
          
          <div className="text-center p-4 bg-cyan-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-8 h-8 text-cyan-600" />
            </div>
            <div className="text-2xl font-bold text-cyan-600 mb-1">87%</div>
            <div className="text-sm text-cyan-700">Büyüme Hızı</div>
          </div>
        </div>

        {/* Biomass Status */}
        <div className="p-4 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900 mb-1">Biyokütle Durumu</h3>
              <p className="text-sm text-gray-600">
                Büyüme koşulları {getEfficiencyStatus(78).status.toLowerCase()} seviyede
              </p>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${getEfficiencyStatus(78).color}`}>
                78%
              </div>
              <div className="text-sm text-gray-600">Hedef: 85%</div>
            </div>
          </div>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-3">
            <div 
              className="h-3 rounded-full transition-all duration-300 bg-emerald-500"
              style={{ width: '78%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* AI Reactor Predictions */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">🤖 Reaktör AI Tahminleri</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>Son güncelleme: {new Date().toLocaleTimeString('tr-TR')}</span>
          </div>
        </div>

        <div className="space-y-4">
          {reactorPredictions.map((prediction) => (
            <div
              key={prediction.id}
              className={`p-4 rounded-lg border-2 ${getPredictionTypeColor(prediction.type)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getPredictionTypeIcon(prediction.type)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold">{prediction.message}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getParameterColor(prediction.parameter)}`}>
                        {getParameterIcon(prediction.parameter)}
                        <span className="ml-1">
                          {prediction.parameter === 'temperature' ? 'Sıcaklık' : 
                           prediction.parameter === 'ph' ? 'pH' : 
                           prediction.parameter === 'humidity' ? 'Nem' : 
                           prediction.parameter === 'catalyst' ? 'Katalizör' :
                           prediction.parameter === 'biomass' ? 'Biyokütle' : 'Besin'}
                        </span>
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      <strong>Olasılık:</strong> {prediction.probability}% | 
                      <strong> Tahmin Zamanı:</strong> {new Date(prediction.timestamp).toLocaleString('tr-TR')}
                    </div>
                    <div className="text-sm font-medium mb-3">
                      <strong>Önerilen Aksiyon:</strong> {prediction.action}
                    </div>
                    
                    {/* Parameter Trend */}
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">Mevcut:</span>
                        <span className="font-medium">{prediction.currentValue}{prediction.unit}</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">Tahmin:</span>
                        <span className="font-medium">{prediction.predictedValue}{prediction.unit}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${
                    prediction.severity === 'high' ? 'bg-red-500' :
                    prediction.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                  <span className="text-xs font-medium uppercase">{prediction.severity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chemical Reaction & Biomass Predictions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">🧪 Kimyasal Reaksiyon & Biyokütle Tahminleri</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2 mb-3">
              <FlaskConical className="w-6 h-6 text-blue-600" />
              <h3 className="font-semibold text-blue-900">Reaksiyon Hızı</h3>
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {reactorData.temperature > 25 ? '↗️ Artıyor' : '↘️ Azalıyor'}
            </div>
            <div className="text-sm text-blue-700 mb-3">
              Sıcaklık artışı reaksiyon hızını etkiliyor
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (reactorData.temperature / 30) * 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2 mb-3">
              <Target className="w-6 h-6 text-green-600" />
              <h3 className="font-semibold text-green-900">Ürün Verimi</h3>
            </div>
            <div className="text-2xl font-bold text-green-600 mb-2">
              {reactorData.ph > 6.5 && reactorData.ph < 7.5 ? '✅ Optimal' : '⚠️ Düşük'}
            </div>
            <div className="text-sm text-green-700 mb-3">
              pH değeri ürün kalitesini etkiliyor
            </div>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(0, Math.min(100, (reactorData.ph - 6) * 50))}%` }}
              ></div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-100 rounded-lg border border-emerald-200">
            <div className="flex items-center space-x-2 mb-3">
              <Sprout className="w-6 h-6 text-emerald-600" />
              <h3 className="font-semibold text-emerald-900">Biyokütle Büyümesi</h3>
            </div>
            <div className="text-2xl font-bold text-emerald-600 mb-2">
              {reactorData.humidity > 70 ? '🌱 Hızlı' : '🌿 Normal'}
            </div>
            <div className="text-sm text-emerald-700 mb-3">
              Nem oranı biyokütle büyümesini etkiliyor
            </div>
            <div className="w-full bg-emerald-200 rounded-full h-2">
              <div 
                className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (reactorData.humidity / 80) * 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-100 rounded-lg border border-amber-200">
            <div className="flex items-center space-x-2 mb-3">
              <Sun className="w-6 h-6 text-amber-600" />
              <h3 className="font-semibold text-amber-900">Fotosentez Verimi</h3>
            </div>
            <div className="text-2xl font-bold text-amber-600 mb-2">
              {reactorData.light > 75 ? '☀️ Yüksek' : '🌤️ Orta'}
            </div>
            <div className="text-sm text-amber-700 mb-3">
              Işık yoğunluğu fotosentezi etkiliyor
            </div>
            <div className="w-full bg-amber-200 rounded-full h-2">
              <div 
                className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${reactorData.light}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">📈 Performans Metrikleri</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-orange-900">
              {((reactorData.temperature / 30) * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-orange-600">Termal Verimlilik</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-purple-900">
              {Math.abs(reactorData.ph - 7) < 0.5 ? '95%' : '78%'}
            </div>
            <div className="text-sm text-purple-600">pH Stabilite</div>
          </div>
          
          <div className="text-center p-4 bg-indigo-50 rounded-lg">
            <Zap className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-indigo-900">
              {reactorData.humidity > 70 ? '92%' : '85%'}
            </div>
            <div className="text-sm text-indigo-600">Nem Kontrolü</div>
          </div>

          <div className="text-center p-4 bg-emerald-50 rounded-lg">
            <Sprout className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-emerald-900">
              78%
            </div>
            <div className="text-sm text-emerald-600">Biyokütle Verimi</div>
          </div>
          
          <div className="text-center p-4 bg-teal-50 rounded-lg">
            <Leaf className="w-8 h-8 text-teal-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-teal-900">
              85%
            </div>
            <div className="text-sm text-teal-600">Besin Verimliliği</div>
          </div>
          
          <div className="text-center p-4 bg-amber-50 rounded-lg">
            <Sun className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-amber-900">
              {reactorData.light}%
            </div>
            <div className="text-sm text-amber-600">Işık Verimliliği</div>
          </div>
        </div>
      </div>

      {/* Alert History */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">📋 Reaktör Uyarı Geçmişi</h2>
        
        <div className="space-y-3">
          {reactorPredictions.map((prediction) => (
            <div
              key={prediction.id}
              className={`p-3 rounded-lg border ${getSeverityColor(prediction.severity)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getSeverityIcon(prediction.severity)}
                  <div>
                    <div className="font-medium">{prediction.message}</div>
                    <div className="text-sm text-gray-600">
                      {new Date(prediction.timestamp).toLocaleString('tr-TR')}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getParameterColor(prediction.parameter)}`}>
                    {getParameterIcon(prediction.parameter)}
                    <span className="ml-1">
                      {prediction.parameter === 'temperature' ? 'Sıcaklık' : 
                       prediction.parameter === 'ph' ? 'pH' : 
                       prediction.parameter === 'humidity' ? 'Nem' : 
                       prediction.parameter === 'catalyst' ? 'Katalizör' :
                       prediction.parameter === 'biomass' ? 'Biyokütle' : 'Besin'}
                    </span>
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    prediction.severity === 'high' ? 'text-red-700 bg-red-100 border-red-200' :
                    prediction.severity === 'medium' ? 'text-yellow-700 bg-yellow-100 border-yellow-200' :
                    'text-green-700 bg-green-100 border-green-200'
                  }`}>
                    {prediction.severity === 'high' ? 'Kritik' : 
                     prediction.severity === 'medium' ? 'Orta' : 'Düşük'}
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

export default Predictions; 
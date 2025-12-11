import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { reportData, entryFloorCO2Data, filteringFloorCO2Data, reactorData, filterEfficiency } from '../data/dummyData';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Zap,
  Leaf,
  Activity,
  Download,
  Filter,
  Building2,
  FlaskConical
} from 'lucide-react';

const Reports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedFloor, setSelectedFloor] = useState<'all' | 'entry' | 'filtering' | 'reactor'>('all');

  const currentReport = reportData.find(r => r.period === selectedPeriod);

  const getPeriodLabel = (period: string) => {
    switch (period) {
      case 'daily': return 'Günlük';
      case 'weekly': return 'Haftalık';
      case 'monthly': return 'Aylık';
      default: return period;
    }
  };

  const getPeriodColor = (period: string) => {
    switch (period) {
      case 'daily': return 'bg-blue-100 text-blue-800';
      case 'weekly': return 'bg-green-100 text-green-800';
      case 'monthly': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-success-600';
    if (efficiency >= 80) return 'text-warning-600';
    return 'text-danger-600';
  };

  const getEfficiencyStatus = (efficiency: number) => {
    if (efficiency >= 90) return 'Mükemmel';
    if (efficiency >= 80) return 'İyi';
    if (efficiency >= 70) return 'Orta';
    return 'Düşük';
  };

  const getEfficiencyBgColor = (efficiency: number) => {
    if (efficiency >= 90) return 'bg-success-100';
    if (efficiency >= 80) return 'bg-warning-100';
    if (efficiency >= 70) return 'bg-orange-100';
    return 'bg-danger-100';
  };

  // Chart data for energy vs CO2 comparison
  const chartData = reportData.map(report => ({
    period: getPeriodLabel(report.period),
    energy: report.energyConsumption,
    co2: report.co2Collected,
    efficiency: report.efficiency
  }));

  // Pie chart data for current period
  const pieData = currentReport ? [
    { name: 'Enerji Tüketimi', value: currentReport.energyConsumption, color: '#ef4444' },
    { name: 'CO₂ Toplanan', value: currentReport.co2Collected, color: '#22c55e' }
  ] : [];

  // Floor-specific data
  const getFloorData = () => {
    switch (selectedFloor) {
      case 'entry':
        return {
          co2Level: entryFloorCO2Data.current,
          riskLevel: entryFloorCO2Data.riskLevel,
          efficiency: 85.2
        };
      case 'filtering':
        return {
          co2Level: filteringFloorCO2Data.current,
          riskLevel: filteringFloorCO2Data.riskLevel,
          efficiency: filterEfficiency.current
        };
      case 'reactor':
        return {
          temperature: reactorData.temperature,
          ph: reactorData.ph,
          humidity: reactorData.humidity,
          efficiency: 92.1
        };
      default:
        return {
          co2Level: Math.round((entryFloorCO2Data.current + filteringFloorCO2Data.current) / 2),
          riskLevel: 'medium',
          efficiency: 88.5
        };
    }
  };

  const floorData = getFloorData();

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">📊 Raporlar</h1>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>PDF İndir</span>
          </button>
        </div>
      </div>

      {/* Period and Floor Selection */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Rapor Filtreleri</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-500">Dönem:</span>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value as 'daily' | 'weekly' | 'monthly')}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="daily">Günlük</option>
                <option value="weekly">Haftalık</option>
                <option value="monthly">Aylık</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-500">Kat:</span>
              <select
                value={selectedFloor}
                onChange={(e) => setSelectedFloor(e.target.value as 'all' | 'entry' | 'filtering' | 'reactor')}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">Tüm Katlar</option>
                <option value="entry">Giriş Katı</option>
                <option value="filtering">Filtreleme Katı</option>
                <option value="reactor">Reaktör Katı</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reportData.map((report) => (
            <div 
              key={report.period} 
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedPeriod === report.period 
                  ? 'border-primary-500 bg-primary-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedPeriod(report.period)}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPeriodColor(report.period)}`}>
                  {getPeriodLabel(report.period)}
                </span>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {report.period === 'daily' ? report.energyConsumption.toLocaleString() :
                 report.period === 'weekly' ? (report.energyConsumption / 7).toFixed(0) :
                 (report.energyConsumption / 30).toFixed(0)} kWh
              </div>
              <div className="text-sm text-gray-500">
                {new Date(report.timestamp).toLocaleDateString('tr-TR')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Period Summary */}
      {currentReport && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {getPeriodLabel(selectedPeriod)} Rapor Özeti - {selectedFloor === 'all' ? 'Tüm Katlar' : 
            selectedFloor === 'entry' ? 'Giriş Katı' : 
            selectedFloor === 'filtering' ? 'Filtreleme Katı' : 'Reaktör Katı'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {currentReport.energyConsumption.toLocaleString()}
              </div>
              <div className="text-sm text-blue-700">kWh Enerji</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-600 mb-1">
                {currentReport.co2Collected.toLocaleString()}
              </div>
              <div className="text-sm text-green-700">kg CO₂</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Activity className="w-8 h-8 text-purple-600" />
              </div>
              <div className={`text-2xl font-bold mb-1 ${getEfficiencyColor(currentReport.efficiency)}`}>
                {currentReport.efficiency}%
              </div>
              <div className="text-sm text-purple-700">Verimlilik</div>
            </div>
            
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {((currentReport.co2Collected / currentReport.energyConsumption) * 1000).toFixed(1)}
              </div>
              <div className="text-sm text-orange-700">kg/kWh</div>
            </div>
          </div>

          {/* Efficiency Status */}
          <div className={`p-4 rounded-lg ${getEfficiencyBgColor(currentReport.efficiency)}`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 mb-1">Verimlilik Durumu</h3>
                <p className="text-sm text-gray-600">
                  {getEfficiencyStatus(currentReport.efficiency)} seviyede
                </p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${getEfficiencyColor(currentReport.efficiency)}`}>
                  {currentReport.efficiency}%
                </div>
                <div className="text-sm text-gray-600">Hedef: 90%</div>
              </div>
            </div>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentReport.efficiency >= 90 ? 'bg-success-500' : 
                  currentReport.efficiency >= 80 ? 'bg-warning-500' : 
                  currentReport.efficiency >= 70 ? 'bg-orange-500' : 'bg-danger-500'
                }`}
                style={{ width: `${currentReport.efficiency}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Energy vs CO2 Comparison Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Enerji Tüketimi vs CO₂ Toplanan</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" fontSize={12} />
            <YAxis yAxisId="left" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" fontSize={12} />
            <Tooltip 
              formatter={(value: number, name: string) => [
                name === 'energy' ? value.toLocaleString() + ' kWh' : 
                name === 'co2' ? value.toLocaleString() + ' kg' : value + '%',
                name === 'energy' ? 'Enerji' : 
                name === 'co2' ? 'CO₂' : 'Verimlilik'
              ]}
            />
            <Bar yAxisId="left" dataKey="energy" fill="#ef4444" name="energy" />
            <Bar yAxisId="right" dataKey="co2" fill="#22c55e" name="co2" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Efficiency Trend Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Verimlilik Trendi</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" fontSize={12} />
            <YAxis fontSize={12} domain={[0, 100]} />
            <Tooltip 
              formatter={(value: number) => [value + '%', 'Verimlilik']}
            />
            <Line 
              type="monotone" 
              dataKey="efficiency" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: '#8b5cf6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Distribution Pie Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {getPeriodLabel(selectedPeriod)} Dönemi Dağılımı
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value.toLocaleString(), 'Değer']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900 mb-3">Detaylı Analiz</h3>
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">{item.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    {item.name === 'Enerji Tüketimi' 
                      ? item.value.toLocaleString() + ' kWh'
                      : item.value.toLocaleString() + ' kg'
                    }
                  </div>
                  <div className="text-xs text-gray-500">
                    {((item.value / pieData.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Performans Metrikleri</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-blue-900">
              {((currentReport?.co2Collected || 0) / (currentReport?.energyConsumption || 1) * 1000).toFixed(2)}
            </div>
            <div className="text-sm text-blue-600">kg CO₂/kWh</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-green-900">
              {currentReport ? (currentReport.efficiency / 100 * 100).toFixed(1) : 0}%
            </div>
            <div className="text-sm text-green-600">Hedef Başarı</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-lg font-semibold text-purple-900">
              {currentReport ? (currentReport.energyConsumption / 24).toFixed(0) : 0}
            </div>
            <div className="text-sm text-purple-600">kWh/Saat</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports; 
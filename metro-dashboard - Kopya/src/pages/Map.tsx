import React, { useState } from 'react';
import {
  MapPin,
  Thermometer,
  Droplets,
  Sun,
  Activity,
  AlertTriangle,
  Megaphone,
  ZoomIn,
  ZoomOut,
  Building2,
  Filter,
  FlaskConical
} from 'lucide-react';

const Map: React.FC = () => {
  const [zoom, setZoom] = useState(1);
  const [selectedSensor, setSelectedSensor] = useState<any>(null);
  const [selectedFloor, setSelectedFloor] = useState<'all' | 'metro' | 'filtering' | 'reactor'>('all');

  // Local schematic data per user spec
  const schematicSensors = [
    // Metro floor
    { id: 'm-co2-1', name: 'CO₂ Sensörü', role: 'Peronda CO₂ ölçümü', type: 'co2', floor: 'Metro', x: '18%', y: '20%' },
    { id: 'm-th-1', name: 'Sıcaklık–Nem', role: 'Peronda sıcaklık ve nem', type: 'temp_hum', floor: 'Metro', x: '70%', y: '28%' },
    // Filtering floor
    { id: 'f-co2r-1', name: 'CO₂ Reaktörü', role: 'CO₂ kimyasal reaktör', type: 'reactor', floor: 'Filtreleme', x: '62%', y: '48%' },
    { id: 'f-buzzer-1', name: 'Buzzer', role: 'Alarm uyarı elemanı', type: 'buzzer', floor: 'Filtreleme', x: '80%', y: '50%' },
    { id: 'f-air-1', name: 'Hava Kalite', role: 'VOC/PM hava kalitesi', type: 'air', floor: 'Filtreleme', x: '30%', y: '52%' },
    { id: 'f-th-1', name: 'Sıcaklık–Nem', role: 'Ortam sıcaklık ve nem', type: 'temp_hum', floor: 'Filtreleme', x: '42%', y: '56%' },
    { id: 'f-gas-1', name: 'Gaz Sensörü A', role: 'Gaz sızıntı tespiti', type: 'gas', floor: 'Filtreleme', x: '24%', y: '58%' },
    { id: 'f-gas-2', name: 'Gaz Sensörü B', role: 'Gaz sızıntı tespiti', type: 'gas', floor: 'Filtreleme', x: '54%', y: '58%' },
    { id: 'f-led-1', name: 'LED', role: 'Durum/gösterge ışığı', type: 'led', floor: 'Filtreleme', x: '70%', y: '54%' },
    // Reactor floor
    { id: 'r-reactor-1', name: 'Reaktör', role: 'Ana reaktör ünitesi', type: 'reactor', floor: 'Reaktör', x: '28%', y: '86%' },
    { id: 'r-th-1', name: 'Sıcaklık–Nem Sensörü', role: 'Reaktör sıcaklık nem ölçümü', type: 'temp_hum', floor: 'Reaktör', x: '48%', y: '80%' },
    { id: 'r-ph-1', name: 'pH Sensörü', role: 'Reaktör pH ölçümü', type: 'ph', floor: 'Reaktör', x: '68%', y: '86%' },
  ];

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'co2': return MapPin;
      case 'temp': return Thermometer;
      case 'temp_hum': return Droplets;
      case 'ph': return Activity;
      case 'gas': return AlertTriangle;
      case 'air': return Sun;
      case 'reactor': return FlaskConical;
      case 'buzzer': return Megaphone;
      case 'led': return MapPin;
      case 'humidity': return Droplets;
      case 'light': return Sun;
      default: return MapPin;
    }
  };

  const getSensorColor = (type: string) => {
    switch (type) {
      case 'co2': return 'text-red-600';
      case 'temp': return 'text-orange-600';
      case 'temp_hum': return 'text-emerald-600';
      case 'ph': return 'text-blue-600';
      case 'gas': return 'text-red-700';
      case 'air': return 'text-yellow-600';
      case 'reactor': return 'text-purple-700';
      case 'buzzer': return 'text-rose-600';
      case 'led': return 'text-gray-700';
      case 'humidity': return 'text-green-600';
      case 'light': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getSensorBgColor = (type: string) => {
    switch (type) {
      case 'co2': return 'bg-red-100';
      case 'temp': return 'bg-orange-100';
      case 'temp_hum': return 'bg-emerald-100';
      case 'ph': return 'bg-blue-100';
      case 'gas': return 'bg-red-50';
      case 'air': return 'bg-yellow-50';
      case 'reactor': return 'bg-purple-50';
      case 'buzzer': return 'bg-rose-50';
      case 'led': return 'bg-gray-100';
      case 'humidity': return 'bg-green-100';
      case 'light': return 'bg-yellow-100';
      default: return 'bg-gray-100';
    }
  };

  

  const filteredSensors = selectedFloor === 'all'
    ? schematicSensors
    : schematicSensors.filter(sensor => {
        if (selectedFloor === 'metro') return sensor.floor === 'Metro';
        if (selectedFloor === 'filtering') return sensor.floor === 'Filtreleme';
        if (selectedFloor === 'reactor') return sensor.floor === 'Reaktör';
        return true;
      });

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">🗺️ Harita & Kat Planı</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-500">Kat:</span>
            <select
              value={selectedFloor}
              onChange={(e) => setSelectedFloor(e.target.value as 'all' | 'metro' | 'filtering' | 'reactor')}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Tüm Katlar</option>
              <option value="metro">Metro Katı</option>
              <option value="filtering">Filtreleme Katı</option>
              <option value="reactor">Reaktör Katı</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-sm text-gray-600 min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.1))}
              className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Sensör Haritası</h2>
          <div className="text-sm text-gray-500">
            {filteredSensors.length} sensör gösteriliyor
          </div>
        </div>

        <div className="relative overflow-auto border border-gray-200 rounded-xl bg-white shadow-sm">
          <div
            className="relative w-full h-[900px] min-w-[1000px]"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
          >
            {/* Schematic background */}
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: '#ffffff',
                backgroundImage:
                  'linear-gradient(to right, rgba(17,24,39,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,39,0.05) 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }}
            >
              {/* Metro Floor */}
              <div className="absolute top-10 left-10 right-10 h-56 border-2 border-blue-300 rounded-xl bg-white/80 shadow-sm">
                <div className="absolute left-4 top-2 text-[11px] font-semibold text-blue-700 px-2 py-0.5 bg-blue-50 rounded">Metro Katı</div>
                {/* Platforms and rails */}
                <div className="absolute left-6 right-6 top-14 h-2 bg-gray-300 rounded"></div>
                <div className="absolute left-6 right-6 top-20 h-2 bg-gray-300 rounded"></div>
                <div className="absolute left-6 right-6 top-8 h-10 bg-gray-100 rounded flex items-center justify-center text-[10px] text-gray-600">Peron A</div>
                <div className="absolute left-6 right-6 bottom-8 h-10 bg-gray-100 rounded flex items-center justify-center text-[10px] text-gray-600">Peron B</div>
                <div className="absolute left-1/2 -translate-x-1/2 top-16 w-40 h-10 bg-gray-200 rounded text-[10px] text-gray-700 flex items-center justify-center shadow">🚆 Tren</div>
              </div>

              {/* Filtering Floor */}
              <div className="absolute top-80 left-10 right-10 h-72 border-2 border-orange-300 rounded-xl bg-white/80 shadow-sm">
                <div className="absolute left-4 top-2 text-[11px] font-semibold text-orange-700 px-2 py-0.5 bg-orange-50 rounded">Filtreleme Katı</div>
                {/* Membrane system */}
                <div className="absolute left-8 top-16 w-72 h-24 border-2 border-orange-200 rounded bg-orange-50 flex items-center justify-center text-[10px] text-orange-700 shadow-sm">Membran Filtre Sistemi</div>
                {/* CO2 Reactor */}
                <div className="absolute right-8 top-16 w-56 h-24 border-2 border-purple-200 rounded bg-purple-50 flex items-center justify-center text-[10px] text-purple-700 shadow-sm">CO₂ Reaktörü</div>
              </div>

              {/* Reactor Floor */}
              <div className="absolute bottom-10 left-10 right-10 h-60 border-2 border-green-300 rounded-xl bg-white/80 shadow-sm">
                <div className="absolute left-4 top-2 text-[11px] font-semibold text-green-700 px-2 py-0.5 bg-green-50 rounded">Reaktör Katı</div>
                <div className="absolute left-8 top-14 w-72 h-28 border-2 border-green-200 rounded bg-green-50 flex items-center justify-center text-[10px] text-green-700 shadow-sm">Reaktör</div>
              </div>

              {/* Corridors and connections */}
              <div className="absolute top-[340px] left-1/2 -translate-x-1/2 w-1 h-24 bg-gray-300"></div>
              <div className="absolute top-[640px] left-1/2 -translate-x-1/2 w-1 h-24 bg-gray-300"></div>
              {/* Decorative route icon placeholder removed */}
            </div>

            {/* Floating controls */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur border border-gray-200 rounded-lg shadow-sm flex items-center divide-x">
              <button
                aria-label="Yakınlaştır"
                onClick={() => setZoom(Math.min(2, zoom + 0.1))}
                className="px-3 py-2 hover:bg-gray-50 text-gray-700"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                aria-label="Uzaklaştır"
                onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
                className="px-3 py-2 hover:bg-gray-50 text-gray-700"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                aria-label="Sıfırla"
                onClick={() => setZoom(1)}
                className="px-3 py-2 hover:bg-gray-50 text-gray-700"
              >
                %100
              </button>
            </div>

            {/* Scale bar */}
            <div className="absolute bottom-4 right-6 bg-white/90 backdrop-blur border border-gray-200 rounded px-3 py-1 text-[11px] text-gray-600 shadow-sm">
              Ölçek: {Math.round(zoom * 100)}%
            </div>

            {/* Sensors with tooltips */}
            {filteredSensors.map((sensor) => {
              const IconComponent = getSensorIcon(sensor.type);
              return (
                <div
                  key={sensor.id}
                  className={`absolute cursor-pointer transition-all duration-200 hover:scale-110 hover:drop-shadow-md ${
                    selectedSensor?.id === sensor.id ? 'z-20' : 'z-10'
                  }`}
                  style={{ left: sensor.x, top: sensor.y }}
                  onClick={() => setSelectedSensor(sensor)}
                >
                  <div className={`w-12 h-12 ${getSensorBgColor(sensor.type)} rounded-full border border-white shadow flex items-center justify-center hover:ring-2 hover:ring-primary-300`}>
                    <IconComponent className={`w-6 h-6 ${getSensorColor(sensor.type)}`} />
                  </div>
                  <div className="w-0.5 h-5 bg-gray-300 mx-auto"></div>
                  {/* Tooltip */}
                  <div className="absolute top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <div className="relative bg-white/95 backdrop-blur px-2 py-1 rounded text-xs font-medium text-gray-700 shadow border border-gray-200">
                      {sensor.name} — {sensor.role}
                      <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-l border-t border-gray-200 rotate-45"></span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sensor Legend */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            { type: 'co2', label: 'CO₂ Sensör' },
            { type: 'temp', label: 'Sıcaklık' },
            { type: 'temp_hum', label: 'Sıcaklık–Nem' },
            { type: 'ph', label: 'pH Sensör' },
            { type: 'gas', label: 'Gaz Sensörü' },
            { type: 'air', label: 'Hava Kalitesi' }
          ].map(({ type, label }) => {
            const IconComponent = getSensorIcon(type);
            return (
              <div key={type} className="flex items-center space-x-2">
                <div className={`w-4 h-4 ${getSensorBgColor(type)} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-3 h-3 ${getSensorColor(type)}`} />
                </div>
                <span className="text-sm text-gray-600">{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Sensor Details */}
      {selectedSensor && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sensör Detayları</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-gray-500">Sensör Adı</div>
              <div className="font-medium">{selectedSensor.name}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Tür</div>
              <div className="font-medium">{selectedSensor.type.toUpperCase()}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Kat</div>
              <div className="font-medium">{selectedSensor.floor}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Konum</div>
              <div className="font-medium">X: {selectedSensor.x}, Y: {selectedSensor.y}</div>
            </div>
          </div>
        </div>
      )}

      {/* Floor Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-center space-x-2 mb-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-blue-900">🚇 Giriş Katı</h3>
          </div>
          <p className="text-blue-700 text-sm">
            Metro istasyonu giriş alanı, CO₂ seviyesi takibi ve havalandırma kontrolü.
          </p>
          <div className="mt-3 text-xs text-blue-600">
            Sensörler: {schematicSensors.filter((s) => s.floor === 'Metro').length} adet
          </div>
        </div>

        <div className="card bg-orange-50 border-orange-200">
          <div className="flex items-center space-x-2 mb-2">
            <Filter className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-orange-900">🔬 Filtreleme Katı</h3>
          </div>
          <p className="text-orange-700 text-sm">
            CO₂ filtreleme sistemleri, risk yönetimi ve acil durum kontrolleri.
          </p>
          <div className="mt-3 text-xs text-orange-600">
            Sensörler: {schematicSensors.filter((s) => s.floor === 'Filtreleme').length} adet
          </div>
        </div>

        <div className="card bg-green-50 border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <FlaskConical className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-green-900">⚗️ Reaktör Katı</h3>
          </div>
          <p className="text-green-700 text-sm">
            Kimyasal reaktörler, sıcaklık, pH ve nem kontrolü.
          </p>
          <div className="mt-3 text-xs text-green-600">
            Sensörler: {schematicSensors.filter((s) => s.floor === 'Reaktör').length} adet
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map; 
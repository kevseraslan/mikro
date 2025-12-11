import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Filter,
  FlaskConical,
  Map,
  BarChart3,
  AlertTriangle,
  Zap
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Ana Ekran' },
    { path: '/metro-floor', icon: Building2, label: 'Metro Katı' },
    { path: '/filtering-floor', icon: Filter, label: 'Filtreleme Katı' },
    { path: '/reactor', icon: FlaskConical, label: 'Reaktör' },
    { path: '/map', icon: Map, label: 'Harita & Kat Planı' },
    { path: '/predictions', icon: AlertTriangle, label: 'Reaktör Tahminleri' },
    { path: '/reports', icon: BarChart3, label: 'Raporlar' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="p-6">
        <div className="flex flex-col items-center mb-8">
          <div className="w-40 h-40 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center mb-4">
            <img src="/orenda-logo.jpg" alt="Orenda" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 text-center">ORENDA KONTROL PANELİ</h1>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-2">Sistem Durumu</div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success-500 rounded-full"></div>
            <span className="text-sm text-gray-700">Çevrimiçi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 
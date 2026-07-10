/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LayoutDashboard, LineChart, Wrench, Settings, Leaf } from 'lucide-react';
import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  onNavigate: (tab: TabType) => void;
  weeklySavedWater: number; // dynamically calculated or constant e.g. 420
}

export default function Sidebar({ activeTab, onNavigate, weeklySavedWater }: SidebarProps) {
  const navItems = [
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics' as TabType, label: 'Analytics', icon: LineChart },
    { id: 'maintenance' as TabType, label: 'Maintenance Log', icon: Wrench },
    { id: 'settings' as TabType, label: 'Settings', icon: Settings }
  ];

  return (
    <aside className="hidden md:flex fixed top-16 bottom-0 left-0 w-64 lg:w-72 flex-col py-6 bg-brand-surface-container border-r border-brand-surface-container-high z-40 transition-all">
      {/* Navigation Links */}
      <nav className="flex flex-col gap-1.5 px-4 mt-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-full font-medium text-sm transition-all duration-150 select-none ${
                isActive
                  ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/10'
                  : 'text-brand-on-surface-variant hover:bg-brand-surface-container-highest hover:text-brand-on-surface'
              }`}
            >
              <IconComponent className={`w-5 h-5 ${isActive ? 'text-white' : 'text-brand-on-surface-variant'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Eco Performance Panel */}
      <div className="mt-auto px-6 mb-4">
        <div className="p-4 bg-brand-primary/10 rounded-2xl border border-brand-primary/15 relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 text-brand-primary/10 group-hover:scale-110 transition-transform duration-300">
            <Leaf className="w-20 h-20" />
          </div>
          
          <p className="text-brand-primary font-bold text-xs uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Leaf className="w-4 h-4" />
            Eco Performance
          </p>
          <div className="w-full bg-brand-surface-container-highest h-2 rounded-full overflow-hidden">
            <div 
              className="bg-brand-primary h-full rounded-full transition-all duration-1000" 
              style={{ width: '88%' }}
            />
          </div>
          <p className="text-brand-on-surface-variant font-bold text-xs mt-3.5">
            Saving <span className="text-brand-primary font-extrabold">{weeklySavedWater}L</span>/week
          </p>
          <p className="text-[10px] text-brand-on-surface-variant/80 mt-1">
            Excellent! System is performing 12% above community average.
          </p>
        </div>
      </div>
    </aside>
  );
}

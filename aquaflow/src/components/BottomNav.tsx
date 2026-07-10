/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, BarChart3, Wrench, User } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onNavigate: (tab: TabType) => void;
}

export default function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  const bottomItems = [
    { id: 'dashboard' as TabType, label: 'Home', icon: Home },
    { id: 'analytics' as TabType, label: 'Charts', icon: BarChart3 },
    { id: 'maintenance' as TabType, label: 'Tools', icon: Wrench },
    { id: 'settings' as TabType, label: 'User', icon: User }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-brand-surface border-t border-brand-surface-container-high shadow-[0_-4px_16px_rgba(42,157,143,0.06)] flex justify-around items-center px-4 pb-2 z-50 rounded-t-2xl">
      {bottomItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center gap-1 py-1 px-4 transition-all duration-200 select-none ${
              isActive
                ? 'bg-brand-secondary-container text-brand-on-secondary-container rounded-2xl scale-105 shadow-sm'
                : 'text-brand-on-surface-variant hover:text-brand-primary'
            }`}
          >
            <IconComponent className="w-5.5 h-5.5 transition-transform" />
            <span className="font-semibold text-[10px] tracking-wide">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

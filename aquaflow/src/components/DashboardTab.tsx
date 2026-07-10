/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, 
  Droplet, 
  RefreshCw, 
  Filter, 
  ShieldCheck, 
  Sprout, 
  Bath, 
  Info, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  Leaf, 
  Play, 
  Check, 
  Plus, 
  ArrowUpRight 
} from 'lucide-react';
import { SystemMetric, SystemAlert, DailyFlow } from '../types';

interface DashboardTabProps {
  metrics: SystemMetric;
  alerts: SystemAlert[];
  weeklyFlow: DailyFlow[];
  onInitiateBackwash: () => void;
  onAlertClick: (id: string) => void;
  onNavigate: (tab: 'dashboard' | 'analytics' | 'maintenance' | 'settings') => void;
  onOpenAddTaskModal: () => void;
}

export default function DashboardTab({
  metrics,
  alerts,
  weeklyFlow,
  onInitiateBackwash,
  onAlertClick,
  onNavigate,
  onOpenAddTaskModal
}: DashboardTabProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  
  const unreadAlerts = alerts.filter(a => !a.read);
  const unreadCount = unreadAlerts.length;

  // Render bento metric card
  const bentoCards = [
    {
      id: 'current-level',
      title: 'Current Level',
      value: `${metrics.currentLevel}%`,
      subText: `~${(metrics.capacity * metrics.currentLevel / 100).toFixed(0)}L`,
      icon: Droplets,
      badge: '+2%',
      badgeType: 'success',
      color: 'text-brand-primary bg-brand-primary/10'
    },
    {
      id: 'daily-collected',
      title: 'Daily Collected',
      value: `${metrics.dailyCollected}L`,
      subText: 'Optimal flow rate',
      icon: Droplet,
      badge: null,
      color: 'text-brand-primary bg-brand-primary/10'
    },
    {
      id: 'reused-today',
      title: 'Reused Today',
      value: `${metrics.reusedToday}L`,
      subText: 'Irrigation + Flush',
      icon: RefreshCw,
      badge: null,
      color: 'text-brand-primary bg-brand-primary/10'
    },
    {
      id: 'filtration',
      title: 'Filtration',
      value: metrics.filtrationStatus,
      subText: 'UVR membrane active',
      icon: Filter,
      badge: 'ACTIVE',
      badgeType: 'active',
      color: 'text-brand-primary bg-brand-primary/10'
    }
  ];

  // SVG parameters for tank circle
  const radius = 70;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (metrics.currentLevel / 100) * circumference;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-8"
    >
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-extrabold text-2xl sm:text-3xl text-brand-on-background tracking-tight">
            System Health: <span className="text-brand-primary">Optimal</span>
          </h2>
          <p className="text-xs sm:text-sm text-brand-on-surface-variant font-medium mt-1">
            Last synced: Today, 10:45 AM &bull; <span className="text-emerald-600 font-bold">Live Sensor Streaming</span>
          </p>
        </div>
        
        {/* Short info badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-brand-primary-container text-brand-on-primary-container rounded-full text-xs font-semibold">
          <Activity className="w-4 h-4 animate-pulse text-brand-primary-fixed" />
          <span>All 6 Sub-systems Nominal</span>
        </div>
      </div>

      {/* Bento Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {bentoCards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              className="bg-brand-surface-lowest p-4 sm:p-5 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between min-h-[140px] md:min-h-[150px] relative overflow-hidden group select-none"
            >
              <div className="flex justify-between items-start">
                <div className={`p-2.5 rounded-xl ${card.color} transition-colors group-hover:bg-brand-primary group-hover:text-white duration-300`}>
                  <IconComp className="w-5.5 h-5.5" />
                </div>
                {card.badge && (
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase ${
                    card.badgeType === 'success' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-brand-primary-fixed text-brand-on-primary-fixed'
                  }`}>
                    {card.badge}
                  </span>
                )}
              </div>
              
              <div className="mt-3">
                <p className="text-xs text-brand-on-surface-variant font-semibold">{card.title}</p>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <p className="text-lg sm:text-2xl font-extrabold text-brand-primary">{card.value}</p>
                  <span className="text-[10px] sm:text-xs text-brand-on-surface-variant font-medium">{card.subText}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Two Columns Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Chart Area - 8 Cols */}
        <div className="lg:col-span-8 bg-brand-surface-lowest p-5 sm:p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col h-[380px] sm:h-[400px]">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background">Water Flow Trends</h3>
              <p className="text-xs text-brand-on-surface-variant mt-0.5">Weekly collection vs reuse</p>
            </div>
            
            {/* Chart Legends */}
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-primary" />
                <span className="text-xs font-semibold text-brand-on-surface-variant">Collected</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-primary-fixed-dim" />
                <span className="text-xs font-semibold text-brand-on-surface-variant">Reused</span>
              </div>
            </div>
          </div>

          {/* Interactive Custom SVG/HTML Chart */}
          <div className="flex-grow flex items-end gap-2 md:gap-4 relative pt-6 px-1 border-b border-brand-surface-container">
            {weeklyFlow.map((data, idx) => {
              const maxLiters = 200; // maximum reference for height scale
              const collectedHeight = `${(data.collected / maxLiters) * 100}%`;
              const reusedHeight = `${(data.reused / maxLiters) * 100}%`;
              const isHovered = hoveredBar === idx;

              return (
                <div 
                  key={data.day} 
                  className="flex-grow flex flex-col items-center h-full justify-end relative group cursor-pointer"
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {/* Tooltip on hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: -5, scale: 0.95 }}
                        animate={{ opacity: 1, y: -30, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.95 }}
                        className="absolute bg-brand-inverse-surface text-brand-inverse-on-surface px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-md z-10 flex flex-col items-center pointer-events-none w-28 text-center"
                      >
                        <p className="text-[9px] uppercase tracking-wide opacity-80">{data.day} Volumes</p>
                        <p className="mt-0.5 font-sans">Collected: {data.collected}L</p>
                        <p className="text-brand-primary-fixed-dim">Reused: {data.reused}L</p>
                        <div className="w-2 h-2 bg-brand-inverse-surface rotate-45 absolute -bottom-1" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Dual Bar Representation */}
                  <div className="w-full flex justify-center items-end gap-1 h-[85%] pb-1.5 relative">
                    {/* Collected Bar */}
                    <motion.div 
                      className={`w-3 sm:w-5 md:w-6 bg-brand-primary rounded-t-md transition-all relative ${isHovered ? 'brightness-110 shadow-lg' : ''}`}
                      initial={{ height: 0 }}
                      animate={{ height: collectedHeight }}
                      transition={{ type: 'spring', stiffness: 60, delay: idx * 0.05 }}
                    />
                    
                    {/* Reused Bar */}
                    <motion.div 
                      className={`w-3 sm:w-5 md:w-6 bg-brand-primary-fixed-dim rounded-t-md transition-all relative ${isHovered ? 'brightness-110 shadow-lg' : ''}`}
                      initial={{ height: 0 }}
                      animate={{ height: reusedHeight }}
                      transition={{ type: 'spring', stiffness: 60, delay: idx * 0.05 + 0.1 }}
                    />
                  </div>

                  <span className="text-[10px] font-bold text-brand-on-surface-variant tracking-wider uppercase pt-2.5 border-t border-brand-surface-container w-full text-center">
                    {data.day}
                  </span>
                </div>
              );
            })}
          </div>
          
          <div className="flex justify-between items-center mt-3 text-[10px] sm:text-xs text-brand-on-surface-variant font-medium">
            <span>Peak capacity benchmark: 200 Liters</span>
            <button 
              onClick={() => onNavigate('analytics')}
              className="text-brand-primary font-bold hover:underline flex items-center gap-0.5"
            >
              Advanced charts
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tank Status Widget - 4 Cols */}
        <div className="lg:col-span-4 bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col items-center justify-center text-center">
          <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background w-full text-left mb-6">Tank Status</h3>
          
          <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
            {/* SVG Background Circle & Progress circle */}
            <svg className="w-full h-full transform -rotate-90">
              {/* Background Track */}
              <circle
                stroke="var(--color-brand-surface-container)"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius + stroke}
                cy={radius + stroke}
              />
              {/* Foreground Meter */}
              <motion.circle
                stroke="var(--color-brand-primary)"
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius + stroke}
                cy={radius + stroke}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </svg>
            
            {/* Center Text Panel */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-extrabold text-4xl text-brand-primary select-none flex items-start">
                {metrics.currentLevel}
                <span className="text-sm font-bold mt-1.5">%</span>
              </span>
              <span className="text-[10px] font-extrabold text-brand-on-surface-variant uppercase tracking-widest mt-0.5">
                Full
              </span>
            </div>
          </div>

          <div className="w-full flex justify-around py-4 border-t border-brand-surface-container">
            <div>
              <p className="text-[10px] font-extrabold text-brand-on-surface-variant uppercase tracking-wider">Capacity</p>
              <p className="font-bold text-sm text-brand-on-surface mt-0.5">{metrics.capacity}L</p>
            </div>
            <div className="border-l border-brand-surface-container-high" />
            <div>
              <p className="text-[10px] font-extrabold text-brand-on-surface-variant uppercase tracking-wider">Available</p>
              <p className="font-bold text-sm text-brand-on-surface mt-0.5">{metrics.capacity - (metrics.capacity * metrics.currentLevel / 100)}L</p>
            </div>
          </div>
        </div>

      </div>

      {/* Second Row Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Filtration Health - 4 Cols */}
        <div className="lg:col-span-4 bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background mb-5">Filtration Health</h3>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-brand-primary-container flex items-center justify-center text-brand-on-primary-container shrink-0">
                <ShieldCheck className="w-7 h-7 text-brand-primary-fixed" />
              </div>
              <div>
                <p className="font-extrabold text-2xl text-brand-primary">{metrics.membraneIntegrity}%</p>
                <p className="text-xs text-brand-on-surface-variant font-medium">Membrane Integrity</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center p-3 rounded-xl bg-brand-surface-low border border-brand-surface-container-high">
                <span className="text-xs font-semibold text-brand-on-surface-variant">Last Cleaned</span>
                <span className="text-xs font-bold text-brand-on-surface">{metrics.lastCleanedDays} days ago</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-brand-surface-low border border-brand-surface-container-high">
                <span className="text-xs font-semibold text-brand-on-surface-variant">Next Due</span>
                <span className="text-xs font-bold text-brand-primary">{metrics.nextDueCleanDate}</span>
              </div>
            </div>
          </div>

          <button 
            id="backwash-init-btn"
            onClick={onInitiateBackwash}
            className="w-full mt-6 py-3 bg-brand-primary hover:bg-brand-primary-container text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4 animate-spin-slow" />
            Initiate Backwash
          </button>
        </div>

        {/* Usage Breakdown - 4 Cols */}
        <div className="lg:col-span-4 bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background mb-5">Usage Breakdown</h3>
            
            <div className="space-y-5">
              {/* Irrigation Item */}
              <div>
                <div className="flex justify-between mb-2 items-center">
                  <span className="text-xs font-bold text-brand-on-surface flex items-center gap-2">
                    <span className="p-1 rounded-lg bg-emerald-100 text-emerald-800">
                      <Sprout className="w-4 h-4" />
                    </span> 
                    Irrigation
                  </span>
                  <span className="text-xs font-extrabold text-brand-on-surface">{metrics.irrigationLiters}L (63%)</span>
                </div>
                <div className="w-full bg-brand-surface-container h-3 rounded-full overflow-hidden">
                  <motion.div 
                    className="bg-brand-primary h-full rounded-full" 
                    initial={{ width: 0 }}
                    animate={{ width: '63%' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Flushing Item */}
              <div>
                <div className="flex justify-between mb-2 items-center">
                  <span className="text-xs font-bold text-brand-on-surface flex items-center gap-2">
                    <span className="p-1 rounded-lg bg-sky-100 text-sky-800">
                      <Bath className="w-4 h-4" />
                    </span> 
                    Flushing
                  </span>
                  <span className="text-xs font-extrabold text-brand-on-surface">{metrics.flushingLiters}L (37%)</span>
                </div>
                <div className="w-full bg-brand-surface-container h-3 rounded-full overflow-hidden">
                  <motion.div 
                    className="bg-brand-tertiary h-full rounded-full" 
                    initial={{ width: 0 }}
                    animate={{ width: '37%' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-brand-secondary-container/30 border border-brand-secondary/10 relative">
            <span className="text-[9px] font-extrabold text-brand-on-secondary-container uppercase tracking-wider block mb-1">
              Impact Highlight
            </span>
            <p className="text-xs text-brand-on-surface-variant font-medium leading-relaxed">
              You've saved enough water today to sustain <span className="text-brand-primary font-bold">3 garden beds</span> for a week!
            </p>
          </div>
        </div>

        {/* Alerts Panel - 4 Cols */}
        <div className="lg:col-span-4 bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background">System Alerts</h3>
              {unreadCount > 0 && (
                <span className="bg-brand-error-container text-brand-on-error-container text-[10px] px-2.5 py-0.5 rounded-full font-extrabold tracking-wide uppercase">
                  {unreadCount} NEW
                </span>
              )}
            </div>

            <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
              {alerts.slice(0, 3).map((alert) => {
                const getAlertIcon = (type: string) => {
                  switch (type) {
                    case 'success':
                      return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
                    case 'warning':
                      return <AlertTriangle className="w-4 h-4 text-amber-500" />;
                    default:
                      return <Info className="w-4 h-4 text-brand-primary" />;
                  }
                };

                return (
                  <div 
                    key={alert.id} 
                    onClick={() => onAlertClick(alert.id)}
                    className={`flex gap-3.5 p-3 rounded-xl hover:bg-brand-surface-low transition-colors cursor-pointer border group relative ${
                      !alert.read ? 'bg-brand-primary/5 border-brand-primary/10' : 'border-transparent opacity-65'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-brand-primary-container/10 flex items-center justify-center shrink-0">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-xs font-bold text-brand-on-surface truncate group-hover:text-brand-primary transition-colors">
                        {alert.title}
                      </p>
                      <p className="text-[11px] text-brand-on-surface-variant truncate mt-0.5">
                        {alert.description}
                      </p>
                    </div>
                    <span className="text-[9px] text-brand-outline mt-1 block select-none whitespace-nowrap shrink-0">{alert.time}</span>
                    
                    {!alert.read && (
                      <span className="absolute left-2 top-2 w-1.5 h-1.5 rounded-full bg-brand-primary" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <button 
            onClick={() => onNavigate('settings')}
            className="w-full mt-4 text-brand-primary font-bold text-xs hover:underline text-center border-t border-brand-surface-container pt-3.5"
          >
            View All Notifications
          </button>
        </div>

      </div>

      {/* Decorative Asset Area (Fluid Animation Hero card) */}
      <div className="relative h-64 rounded-3xl overflow-hidden bg-brand-primary-container border border-brand-primary/20 shadow-lg select-none group">
        {/* Subtle Water Fluid Wave SVGs */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-primary-container z-0 opacity-95" />
        <div className="absolute inset-x-0 bottom-0 h-28 opacity-15 overflow-hidden z-0">
          <svg className="w-full h-full fill-white/20 animate-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,60 C150,110 350,10 500,60 C650,110 850,10 1000,60 C1150,110 1350,10 1500,60 L1500,120 L0,120 Z" />
          </svg>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 sm:p-8 text-brand-on-primary-container z-10">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-brand-primary-fixed mb-4 border border-white/20"
          >
            <Leaf className="w-8 h-8" />
          </motion.div>
          <h4 className="font-extrabold text-lg sm:text-2xl mb-2 text-white">Sustainable Living Made Fluid</h4>
          <p className="text-xs sm:text-sm max-w-lg text-brand-on-primary-container/90 leading-relaxed font-medium">
            AquaFlow automates your domestic water cycle, reducing carbon footprint while maintaining gorgeous garden spaces and green landscapes automatically.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

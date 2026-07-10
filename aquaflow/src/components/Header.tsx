/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Waves, ShieldCheck, Info, CheckCircle2, AlertTriangle, Check } from 'lucide-react';
import { SystemAlert } from '../types';
import { AVATAR_URL } from '../data';

interface HeaderProps {
  alerts: SystemAlert[];
  onMarkAllAsRead: () => void;
  onToggleAlert: (id: string) => void;
  onNavigate: (tab: 'dashboard' | 'analytics' | 'maintenance' | 'settings') => void;
  activeTab: string;
}

export default function Header({ alerts, onMarkAllAsRead, onToggleAlert, onNavigate, activeTab }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = alerts.filter(a => !a.read).length;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default:
        return <Info className="w-5 h-5 text-brand-primary" />;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-brand-surface-lowest border-b border-brand-surface-container-high z-50 px-5 md:px-8 flex items-center justify-between">
      {/* Brand Logo */}
      <div 
        className="flex items-center gap-2.5 cursor-pointer select-none"
        onClick={() => onNavigate('dashboard')}
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary"
        >
          <Waves className="w-6 h-6" id="header-logo-icon" />
        </motion.div>
        <div className="flex flex-col">
          <span className="font-bold text-xl tracking-tight text-brand-primary font-sans leading-none">AquaFlow</span>
          <span className="text-[10px] text-brand-on-surface-variant font-medium tracking-wide uppercase mt-0.5">Greywater System</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-4">
        {/* Notifications Trigger */}
        <div className="relative">
          <button 
            id="notifications-bell-btn"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-brand-on-surface-variant hover:bg-brand-surface-low active:scale-95 transition-all relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-brand-error text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 md:w-96 bg-brand-surface-lowest rounded-2xl shadow-xl border border-brand-surface-container-highest z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-brand-surface-container-high flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-brand-on-surface text-sm">System Notifications</h4>
                      <p className="text-xs text-brand-on-surface-variant mt-0.5">{unreadCount} unread alerts</p>
                    </div>
                    {unreadCount > 0 && (
                      <button 
                        onClick={() => {
                          onMarkAllAsRead();
                          setShowNotifications(false);
                        }}
                        className="text-xs text-brand-primary font-semibold hover:underline flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-brand-surface-container">
                    {alerts.length === 0 ? (
                      <div className="p-6 text-center text-brand-on-surface-variant text-sm">
                        No alerts at this time.
                      </div>
                    ) : (
                      alerts.map((alert) => (
                        <div 
                          key={alert.id} 
                          className={`p-3.5 flex gap-3 hover:bg-brand-surface-low transition-colors cursor-pointer ${!alert.read ? 'bg-brand-primary/5' : ''}`}
                          onClick={() => {
                            onToggleAlert(alert.id);
                          }}
                        >
                          <div className="shrink-0 mt-0.5">
                            {getAlertIcon(alert.type)}
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-start justify-between gap-2">
                              <p className={`text-xs ${!alert.read ? 'font-bold' : 'font-medium'} text-brand-on-surface`}>
                                {alert.title}
                              </p>
                              <span className="text-[10px] text-brand-on-surface-variant whitespace-nowrap">{alert.time}</span>
                            </div>
                            <p className="text-[11px] text-brand-on-surface-variant mt-0.5 line-clamp-2">
                              {alert.description}
                            </p>
                            {!alert.read && (
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5" />
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-2 border-t border-brand-surface-container-high bg-brand-surface-low/50 text-center">
                    <button 
                      onClick={() => {
                        onNavigate('dashboard');
                        setShowNotifications(false);
                      }}
                      className="text-xs font-semibold text-brand-primary hover:underline w-full py-1.5"
                    >
                      View All in Dashboard
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Avatar Trigger */}
        <div className="relative">
          <button 
            id="profile-menu-btn"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-primary/20 hover:border-brand-primary cursor-pointer active:scale-95 transition-all"
          >
            <img 
              className="w-full h-full object-cover" 
              alt="Elena Rostova" 
              src={AVATAR_URL}
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {showProfileMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-64 bg-brand-surface-lowest rounded-2xl shadow-xl border border-brand-surface-container-highest z-50 overflow-hidden p-4"
                >
                  <div className="flex items-center gap-3 pb-3 border-b border-brand-surface-container-high mb-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-brand-primary/10">
                      <img 
                        className="w-full h-full object-cover" 
                        alt="Elena Rostova" 
                        src={AVATAR_URL}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-on-surface text-sm">Elena Rostova</h4>
                      <p className="text-[11px] text-brand-on-surface-variant">Environmental Engineer</p>
                      <span className="inline-block bg-brand-primary/10 text-brand-primary text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1">
                        SysAdmin
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button 
                      onClick={() => {
                        onNavigate('settings');
                        setShowProfileMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between hover:bg-brand-surface-low transition-colors ${activeTab === 'settings' ? 'bg-brand-primary/10 text-brand-primary' : 'text-brand-on-surface-variant'}`}
                    >
                      <span>System Settings</span>
                      <span className="text-[10px] opacity-60">⌘S</span>
                    </button>
                    <button 
                      onClick={() => {
                        onNavigate('maintenance');
                        setShowProfileMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between hover:bg-brand-surface-low transition-colors ${activeTab === 'maintenance' ? 'bg-brand-primary/10 text-brand-primary' : 'text-brand-on-surface-variant'}`}
                    >
                      <span>Maintenance Tasks</span>
                    </button>
                    <button 
                      onClick={() => {
                        onNavigate('analytics');
                        setShowProfileMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between hover:bg-brand-surface-low transition-colors ${activeTab === 'analytics' ? 'bg-brand-primary/10 text-brand-primary' : 'text-brand-on-surface-variant'}`}
                    >
                      <span>Analytics Logs</span>
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-brand-surface-container-high flex justify-between items-center text-[10px] text-brand-on-surface-variant">
                    <span>Firmware v2.4.1</span>
                    <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                      Connected
                    </span>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

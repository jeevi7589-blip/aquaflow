/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Settings, 
  Sliders, 
  Bell, 
  ShieldAlert, 
  Cpu, 
  Droplet, 
  Heart, 
  UserCheck, 
  Check, 
  Save 
} from 'lucide-react';
import { AVATAR_URL } from '../data';

interface SettingsTabProps {
  weeklySavingsTarget: number;
  onUpdateSavingsTarget: (target: number) => void;
  systemName: string;
  onUpdateSystemName: (name: string) => void;
}

export default function SettingsTab({
  weeklySavingsTarget,
  onUpdateSavingsTarget,
  systemName,
  onUpdateSystemName
}: SettingsTabProps) {
  // Local profile states
  const [profileName, setProfileName] = useState('Elena Rostova');
  const [profileEmail, setProfileEmail] = useState('elena.rostova@ecoflow.org');
  const [hasSavedProfile, setHasSavedProfile] = useState(false);

  // System States
  const [pumpPressure, setPumpPressure] = useState(3.2); // BAR
  const [autoBackwash, setAutoBackwash] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [chlorineDosage, setChlorineDosage] = useState(0.15); // mg/L
  const [localSysName, setLocalSysName] = useState(systemName);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSavedProfile(true);
    setTimeout(() => setHasSavedProfile(false), 2000);
  };

  const handleSystemSave = () => {
    onUpdateSystemName(localSysName);
    setHasSavedProfile(true);
    setTimeout(() => setHasSavedProfile(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Title */}
      <div>
        <h2 className="font-extrabold text-2xl text-brand-on-background tracking-tight">System Configuration & Settings</h2>
        <p className="text-xs sm:text-sm text-brand-on-surface-variant font-medium mt-0.5">
          Modify technical thresholds, safety variables, alerts, and administrator profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Profile Card & Account Details - 6 Cols */}
        <div className="lg:col-span-6 bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base text-brand-on-background mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-brand-primary" />
              Administrator Profile
            </h3>

            {/* Avatar block */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-brand-surface-low border border-brand-surface-container-high mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-primary/20 shrink-0">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Profile" 
                  src={AVATAR_URL} 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-extrabold text-sm text-brand-on-surface">Elena Rostova</p>
                <p className="text-xs text-brand-on-surface-variant font-medium">Head Environmental & Systems Architect</p>
                <p className="text-[10px] text-brand-outline mt-1 font-semibold uppercase tracking-wider">SysID: #9403-E</p>
              </div>
            </div>

            {/* Account Form */}
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input 
                  type="email" 
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                />
              </div>

              <div className="pt-2 flex justify-between items-center">
                <p className="text-[10px] text-brand-on-surface-variant/80 italic font-medium">Last profile sync: Today, 09:12 AM</p>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-primary hover:bg-brand-primary-container text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 select-none"
                >
                  {hasSavedProfile ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  {hasSavedProfile ? 'Profile Saved' : 'Save Details'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* System parameters and toggles - 6 Cols */}
        <div className="lg:col-span-6 bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base text-brand-on-background mb-4 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-brand-primary" />
              Water System Calibration
            </h3>

            <div className="space-y-5">
              
              {/* System Name */}
              <div>
                <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                  Dashboard System Brand Name
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={localSysName}
                    onChange={(e) => setLocalSysName(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                  />
                  <button 
                    onClick={handleSystemSave}
                    className="p-2.5 bg-brand-primary hover:bg-brand-primary-container text-white rounded-xl transition-all"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Eco Goal Selector */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider">
                    Weekly Water Saving Target
                  </label>
                  <span className="text-xs font-extrabold text-brand-primary">{weeklySavingsTarget} Liters</span>
                </div>
                
                <input 
                  type="range" 
                  min="250" 
                  max="600" 
                  step="10" 
                  value={weeklySavingsTarget} 
                  onChange={(e) => onUpdateSavingsTarget(Number(e.target.value))}
                  className="w-full accent-brand-primary h-1.5 bg-brand-surface-container rounded-lg cursor-pointer"
                />
                
                <div className="flex justify-between text-[9px] font-extrabold text-brand-on-surface-variant uppercase tracking-wide mt-1.5">
                  <span>Standard Conservation (250L)</span>
                  <span>Eco Champion (600L)</span>
                </div>
              </div>

              {/* Pump pressure calibration */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider">
                    Chamber Pressurization
                  </label>
                  <span className="text-xs font-extrabold text-brand-primary">{pumpPressure.toFixed(1)} BAR</span>
                </div>
                
                <input 
                  type="range" 
                  min="1.5" 
                  max="5.0" 
                  step="0.1" 
                  value={pumpPressure} 
                  onChange={(e) => setPumpPressure(Number(e.target.value))}
                  className="w-full accent-brand-primary h-1.5 bg-brand-surface-container rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-extrabold text-brand-on-surface-variant uppercase tracking-wide mt-1.5">
                  <span>Low Energy Flow (1.5)</span>
                  <span>High Yield Flow (5.0)</span>
                </div>
              </div>

              {/* Scale dosage */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider">
                    Anti-Scale Chemical Dosage
                  </label>
                  <span className="text-xs font-extrabold text-brand-primary">{chlorineDosage.toFixed(2)} mg/L</span>
                </div>
                
                <input 
                  type="range" 
                  min="0.05" 
                  max="0.40" 
                  step="0.01" 
                  value={chlorineDosage} 
                  onChange={(e) => setChlorineDosage(Number(e.target.value))}
                  className="w-full accent-brand-primary h-1.5 bg-brand-surface-container rounded-lg cursor-pointer"
                />
              </div>

              {/* Toggles */}
              <div className="space-y-3.5 pt-2 border-t border-brand-surface-container">
                {/* Auto backwash */}
                <div className="flex items-center justify-between">
                  <div className="pr-4">
                    <p className="text-xs font-bold text-brand-on-surface">Auto Backwash Trigger</p>
                    <p className="text-[10px] text-brand-on-surface-variant">Initiates reverse wash automatically when membrane reaches critical silt index.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setAutoBackwash(!autoBackwash)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${autoBackwash ? 'bg-brand-primary' : 'bg-brand-surface-container-highest'}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${autoBackwash ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Email warnings */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-brand-on-surface">Email Critical Warnings</p>
                    <p className="text-[10px] text-brand-on-surface-variant">Receive automated diagnostic alerts directly in your administrator mailbox.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setEmailAlerts(!emailAlerts)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${emailAlerts ? 'bg-brand-primary' : 'bg-brand-surface-container-highest'}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${emailAlerts ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Firmware specifications summary card */}
      <div className="bg-brand-surface-lowest p-5 sm:p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)]">
        <h3 className="font-extrabold text-base text-brand-on-background mb-3 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-brand-primary" />
          Technical Module Specifications
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-3 bg-brand-surface-low border border-brand-surface-container-high rounded-xl">
            <span className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wide">Board Controller</span>
            <p className="text-xs font-extrabold text-brand-on-surface mt-0.5">ESP-32-Eco S3</p>
          </div>
          <div className="p-3 bg-brand-surface-low border border-brand-surface-container-high rounded-xl">
            <span className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wide">Antenna Signal</span>
            <p className="text-xs font-extrabold text-brand-on-surface mt-0.5">-62 dBm (Excellent)</p>
          </div>
          <div className="p-3 bg-brand-surface-low border border-brand-surface-container-high rounded-xl">
            <span className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wide">Security Chipset</span>
            <p className="text-xs font-extrabold text-brand-on-surface mt-0.5">SHA-256 ATEC608</p>
          </div>
          <div className="p-3 bg-brand-surface-low border border-brand-surface-container-high rounded-xl">
            <span className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wide">Flow Sensor Link</span>
            <p className="text-xs font-extrabold text-brand-on-surface mt-0.5">RS-485 Modbus RTU</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

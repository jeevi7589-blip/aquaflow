/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TabType = 'dashboard' | 'analytics' | 'maintenance' | 'settings';

export interface SystemMetric {
  currentLevel: number; // e.g. 85 for 85%
  dailyCollected: number; // L
  reusedToday: number; // L
  filtrationStatus: 'Optimal' | 'Filter Cleaning' | 'Maintenance Required';
  capacity: number; // L e.g. 5000
  available: number; // L e.g. 750 (which is capacity - currentLevel_L)
  membraneIntegrity: number; // % e.g. 92
  lastCleanedDays: number; // e.g. 2
  nextDueCleanDate: string; // e.g. 'Oct 25, 2026'
  irrigationLiters: number;
  flushingLiters: number;
}

export interface SystemAlert {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  category: 'Filter' | 'Pump' | 'Tank' | 'Valve' | 'General';
  status: 'Pending' | 'Completed';
  date: string;
  technician: string;
  description: string;
}

export interface DailyFlow {
  day: string;
  collected: number;
  reused: number;
}

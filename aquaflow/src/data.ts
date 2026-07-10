/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SystemMetric, SystemAlert, MaintenanceTask, DailyFlow } from './types';

export const AVATAR_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDWHxb-HoHSzQxQrtxmRq4b6LcCdNpbcibIGtAiJrUG2lZyAExPiZ3qBAlbhITUGyyn91eTr3KdFA2ySLloyi246HFGq7whzxBXDaVnbR47-6EYZnrYYtvva404VQ0yoKKGzcynAGgtPgbBaVW_5SpTsfYZJEP7PJleQ8oIYT8Z7qmvcVlsO7aKLreIa3lHmltSa_A4iRfbCewE9qXXJ6hOJq2_SnYhMdVcPut0yFn5hBt_is7dK-ADQwHKihoqK4y5d55ZP9umU99R";

export const initialMetrics: SystemMetric = {
  currentLevel: 85,
  dailyCollected: 120,
  reusedToday: 95,
  filtrationStatus: 'Optimal',
  capacity: 5000,
  available: 750, // Calculated as: Capacity - CurrentLevelInLiters (85% of 5000 = 4250, so 5000 - 4250 = 750L)
  membraneIntegrity: 92,
  lastCleanedDays: 2,
  nextDueCleanDate: 'Oct 25, 2026',
  irrigationLiters: 60,
  flushingLiters: 35
};

export const initialAlerts: SystemAlert[] = [
  {
    id: 'alert-1',
    title: 'Tank at 85% Capacity',
    description: 'Collection rate optimal. No action needed.',
    time: '10m ago',
    type: 'info',
    read: false
  },
  {
    id: 'alert-2',
    title: 'Filter status: Optimal',
    description: 'Post-filtration water quality verified.',
    time: '2h ago',
    type: 'success',
    read: false
  },
  {
    id: 'alert-3',
    title: 'Pump sync successful',
    description: 'Main control unit connected to cloud.',
    time: 'Yesterday',
    type: 'info',
    read: true
  },
  {
    id: 'alert-4',
    title: 'Membrane Check Needed Soon',
    description: 'Scheduled calibration coming up in 5 days.',
    time: 'Yesterday',
    type: 'warning',
    read: true
  }
];

export const initialTasks: MaintenanceTask[] = [
  {
    id: 'task-1',
    title: 'Pre-Filter Screen Clean',
    category: 'Filter',
    status: 'Completed',
    date: '2026-07-03',
    technician: 'Elena Rostova',
    description: 'Cleared organic sediment and leaves from the initial separation chamber. Flow rate restored.'
  },
  {
    id: 'task-2',
    title: 'Pump Seal Verification',
    category: 'Pump',
    status: 'Completed',
    date: '2026-06-28',
    technician: 'Marcus Chen',
    description: 'Checked primary pressurization pump seals for micro-leaks. Torque values within nominal limits.'
  },
  {
    id: 'task-3',
    title: 'pH Electrode Calibration',
    category: 'General',
    status: 'Pending',
    date: '2026-07-06',
    technician: 'Elena Rostova',
    description: 'Calibrate water quality probe with standard buffers to ensure accurate pH logging.'
  },
  {
    id: 'task-4',
    title: 'Solvent Backwash Chamber Flush',
    category: 'Filter',
    status: 'Pending',
    date: '2026-07-10',
    technician: 'System Automated',
    description: 'Initiate pressurized hydraulic reverse purge to clear biological biofilm.'
  }
];

export const weeklyFlowData: DailyFlow[] = [
  { day: 'Mon', collected: 110, reused: 85 },
  { day: 'Tue', collected: 140, reused: 110 },
  { day: 'Wed', collected: 90, reused: 75 },
  { day: 'Thu', collected: 170, reused: 150 },
  { day: 'Fri', collected: 120, reused: 95 },
  { day: 'Sat', collected: 60, reused: 45 },
  { day: 'Sun', collected: 105, reused: 85 }
];

export const hourlyFlowData = [
  { time: '06:00', collected: 10, reused: 5 },
  { time: '08:00', collected: 35, reused: 15 },
  { time: '10:00', collected: 25, reused: 20 },
  { time: '12:00', collected: 15, reused: 25 },
  { time: '14:00', collected: 8,  reused: 12 },
  { time: '16:00', collected: 12, reused: 10 },
  { time: '18:00', collected: 40, reused: 30 },
  { time: '20:00', collected: 20, reused: 25 },
  { time: '22:00', collected: 5,  reused: 8 }
];

export const filterQualityHistory = [
  { test: 'Turbidity', value: '0.15 NTU', status: 'Optimal', icon: 'sparkles' },
  { test: 'pH Level', value: '7.2 pH', status: 'Optimal', icon: 'beaker' },
  { test: 'Dissolved Oxygen', value: '8.4 mg/L', status: 'Optimal', icon: 'wind' },
  { test: 'Chlorine Residual', value: '0.2 mg/L', status: 'Optimal', icon: 'shield-check' }
];

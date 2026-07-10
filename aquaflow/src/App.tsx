import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Waves, 
  RefreshCw, 
  ShieldCheck, 
  AlertTriangle, 
  Plus, 
  X, 
  Check, 
  Gauge, 
  Flame, 
  Eye, 
  ShieldAlert 
} from 'lucide-react';

import { TabType, SystemMetric, SystemAlert, MaintenanceTask } from './types';
import { initialMetrics, initialAlerts, initialTasks, weeklyFlowData } from './data';

// Import our modular subcomponents
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import DashboardTab from './components/DashboardTab';
import AnalyticsTab from './components/AnalyticsTab';
import MaintenanceTab from './components/MaintenanceTab';
import SettingsTab from './components/SettingsTab';
import Login from './pages/Login';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Core App States
  const [metrics, setMetrics] = useState<SystemMetric>(initialMetrics);
  const [alerts, setAlerts] = useState<SystemAlert[]>(initialAlerts);
  const [tasks, setTasks] = useState<MaintenanceTask[]>(initialTasks);
  const [weeklyFlow, setWeeklyFlow] = useState(weeklyFlowData);
  const [systemName, setSystemName] = useState('AquaFlow');
  const [weeklySavingsTarget, setWeeklySavingsTarget] = useState(420);

  // Backwash Sequence States
  const [showBackwashModal, setShowBackwashModal] = useState(false);
  const [backwashStep, setBackwashStep] = useState(1);
  const [backwashStatus, setBackwashStatus] = useState<'idle' | 'running' | 'completed'>('idle');

  // Modal trigger helper to open the Add Task card directly in Maintenance Tab
  const [openAddTaskInTab, setOpenAddTaskInTab] = useState(false);

  // Backwash simulation timer loop
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (showBackwashModal && backwashStatus === 'running') {
      if (backwashStep < 5) {
        timer = setTimeout(() => {
          setBackwashStep(prev => prev + 1);
        }, 1800);
      } else {
        // Step 5 completed
        setBackwashStatus('completed');
        
        // Update metrics
        setMetrics(prev => ({
          ...prev,
          membraneIntegrity: 100,
          lastCleanedDays: 0,
          filtrationStatus: 'Optimal'
        }));

        // Append a new automated log task
        const newLog: MaintenanceTask = {
          id: `task-${Date.now()}`,
          title: 'Automated Hydraulic Reverse Backwash Purge',
          category: 'Filter',
          status: 'Completed',
          date: new Date().toISOString().split('T')[0],
          technician: 'AquaFlow Automated System',
          description: 'High-pressure backwash sequence completed. Silt index purged. Filter membrane integrity restored to 100% capacity.'
        };
        setTasks(prev => [newLog, ...prev]);

        // Add an alert
        const newAlert: SystemAlert = {
          id: `alert-${Date.now()}`,
          title: 'Backwash Cycle Complete',
          description: 'Membrane integrity restored to 100%. Flow rates normalized.',
          time: 'Just now',
          type: 'success',
          read: false
        };
        setAlerts(prev => [newAlert, ...prev]);
      }
    }
    return () => clearTimeout(timer);
  }, [showBackwashModal, backwashStep, backwashStatus]);

  // Action Handlers
  const handleMarkAllAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  };

  const handleToggleAlert = (id: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, read: !a.read };
      }
      return a;
    }));
  };

  const handleAddTask = (task: Omit<MaintenanceTask, 'id'>) => {
    const newTaskWithId: MaintenanceTask = {
      ...task,
      id: `task-${Date.now()}`
    };
    setTasks(prev => [newTaskWithId, ...prev]);

    // Also trigger an info alert about new task registration
    const newAlert: SystemAlert = {
      id: `alert-${Date.now()}`,
      title: 'New Maintenance Task Logged',
      description: `Task "${task.title}" has been assigned to ${task.technician}.`,
      time: 'Just now',
      type: 'info',
      read: false
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const handleToggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Completed' ? 'Pending' : 'Completed';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const startBackwashCycle = () => {
    setBackwashStep(1);
    setBackwashStatus('running');
    setShowBackwashModal(true);
  };

  const closeBackwashModal = () => {
    setShowBackwashModal(false);
    setBackwashStatus('idle');
    setBackwashStep(1);
  };

  const triggerAddTaskFlow = () => {
    setOpenAddTaskInTab(true);
    setActiveTab('maintenance');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  if (!isLoggedIn) {
  return <Login onLogin={() => setIsLoggedIn(true)} />;
}


  return (
    
    <div className="bg-brand-surface text-brand-on-surface min-h-screen font-sans">
      
      {/* Universal TopAppBar */}
      <Header 
        alerts={alerts}
        onMarkAllAsRead={handleMarkAllAsRead}
        onToggleAlert={handleToggleAlert}
        onNavigate={(tab) => {
          setActiveTab(tab);
          setOpenAddTaskInTab(false);
        }}
        activeTab={activeTab}
      />

      {/* Main Grid Scaffold */}
      <div className="flex pt-16">
        
        {/* Desktop Drawer Sidebar */}
        <Sidebar 
          activeTab={activeTab}
          onNavigate={(tab) => {
            setActiveTab(tab);
            setOpenAddTaskInTab(false);
          }}
          weeklySavedWater={weeklySavingsTarget}
        />

        {/* Content Container Area */}
        <main className="flex-grow pt-8 pb-28 md:pb-12 px-5 sm:px-8 md:ml-64 lg:ml-72 transition-all">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardTab 
                metrics={metrics}
                alerts={alerts}
                weeklyFlow={weeklyFlow}
                onInitiateBackwash={startBackwashCycle}
                onAlertClick={handleToggleAlert}
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  setOpenAddTaskInTab(false);
                }}
                onOpenAddTaskModal={triggerAddTaskFlow}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsTab weeklyFlow={weeklyFlow} />
            )}

            {activeTab === 'maintenance' && (
              <MaintenanceTab 
                tasks={tasks}
                metrics={metrics}
                onAddTask={handleAddTask}
                onToggleTaskStatus={handleToggleTaskStatus}
                onInitiateBackwash={startBackwashCycle}
                openAddTaskInitially={openAddTaskInTab}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsTab 
                weeklySavingsTarget={weeklySavingsTarget}
                onUpdateSavingsTarget={setWeeklySavingsTarget}
                systemName={systemName}
                onUpdateSystemName={setSystemName}
              />
            )}
          </div>
        </main>
      </div>

      {/* Mobile Sticky Floating Action Button (Only on main Dashboard) */}
      {activeTab === 'dashboard' && (
        <button
          id="mobile-task-fab"
          onClick={triggerAddTaskFlow}
          className="fixed bottom-24 right-6 md:bottom-8 md:right-8 w-14 h-14 bg-brand-primary text-white rounded-2xl shadow-2xl flex items-center justify-center active:scale-90 transition-all z-40 group select-none hover:bg-brand-primary-container"
        >
          <Plus className="w-6 h-6 transition-transform group-hover:rotate-90" />
          <span className="absolute right-full mr-3.5 bg-brand-inverse-surface text-brand-inverse-on-surface text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            New Maintenance Task
          </span>
        </button>
      )}

      {/* Bottom Nav bar on Mobile */}
      <BottomNav activeTab={activeTab} onNavigate={(tab) => {
        setActiveTab(tab);
        setOpenAddTaskInTab(false);
      }} />

      {/* Backwash Sequence Immersive Simulation Modal */}
      <AnimatePresence>
        {showBackwashModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={backwashStatus === 'completed' ? closeBackwashModal : undefined}
              className="absolute inset-0 bg-brand-on-background/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-brand-surface-lowest rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-brand-outline-variant/15 z-10 overflow-hidden text-center"
            >
              {/* Backwash status steps */}
              {backwashStatus === 'running' ? (
                <div>
                  {/* Step visual graphics */}
                  <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                      className="absolute inset-0 rounded-full border-4 border-brand-primary/20 border-t-brand-primary"
                    />
                    <Waves className="w-10 h-10 text-brand-primary animate-pulse" />
                  </div>

                  <span className="inline-block bg-brand-primary/10 text-brand-primary text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest mb-2.5">
                    Step {backwashStep} of 5
                  </span>

                  <h3 className="font-extrabold text-xl text-brand-on-surface mb-2">
                    {backwashStep === 1 && 'Isolating Intake Valve...'}
                    {backwashStep === 2 && 'Reversing Pressurization Flow...'}
                    {backwashStep === 3 && 'Purging Membrane Silt Accumulation...'}
                    {backwashStep === 4 && 'Sterilizing Filtration Chamber...'}
                    {backwashStep === 5 && 'Recalibrating Telemetry Sensors...'}
                  </h3>

                  <p className="text-xs text-brand-on-surface-variant max-w-sm mx-auto leading-relaxed">
                    {backwashStep === 1 && 'Intake solenoid valves are locked closed to prevent graywater spill into the sanitized chambers.'}
                    {backwashStep === 2 && 'Primary hydraulic pump speed boosting to 4.5 BAR to push water backward through the filter.'}
                    {backwashStep === 3 && 'Hydraulic high-pressure reverse purge actively flushing particulate matter and biofilm sediment.'}
                    {backwashStep === 4 && 'Activating intensive UV-C purification emitters to eliminate scaling bacteria microorganisms.'}
                    {backwashStep === 5 && 'Verifying differential pressure drop across membranes and normalizing system metrics.'}
                  </p>

                  {/* Step Indicator dots */}
                  <div className="flex justify-center gap-2 mt-6">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <div 
                        key={s} 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          s === backwashStep 
                            ? 'w-6 bg-brand-primary' 
                            : s < backwashStep 
                              ? 'w-2 bg-brand-primary-fixed-dim' 
                              : 'w-2 bg-brand-surface-container'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Success Screen */}
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mx-auto mb-2">
                    <Check className="w-8 h-8" />
                  </div>

                  <h3 className="font-extrabold text-2xl text-brand-on-surface">Backwash Complete!</h3>
                  <p className="text-xs sm:text-sm text-brand-on-surface-variant max-w-sm mx-auto leading-relaxed">
                    The automated membrane backwash sequence finished successfully. Chamber pressure levels returned to nominal, and membrane filtration integrity has been restored to <span className="text-brand-primary font-bold">100%</span>.
                  </p>

                  <div className="bg-brand-surface-low p-4 rounded-xl border border-brand-surface-container text-left space-y-2 mt-4 text-xs font-semibold text-brand-on-surface-variant">
                    <div className="flex justify-between">
                      <span>Membrane Integrity:</span>
                      <span className="text-emerald-700 font-bold">100%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Differential Pressure:</span>
                      <span className="text-brand-on-surface">1.2 BAR (Normal)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Cleaned Status:</span>
                      <span className="text-brand-on-surface">Just Now</span>
                    </div>
                  </div>

                  <button 
                    onClick={closeBackwashModal}
                    className="w-full mt-6 py-3 bg-brand-primary hover:bg-brand-primary-container text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all select-none"
                  >
                    Confirm & Dismiss
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
        </AnimatePresence>
    </div>
  );
}
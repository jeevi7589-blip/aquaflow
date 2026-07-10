/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  Plus, 
  Calendar, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Tag, 
  Cpu, 
  RefreshCw, 
  Filter as FilterIcon, 
  Sparkles, 
  FileText, 
  Activity,
  Check
} from 'lucide-react';
import { MaintenanceTask, SystemMetric } from '../types';

interface MaintenanceTabProps {
  tasks: MaintenanceTask[];
  metrics: SystemMetric;
  onAddTask: (task: Omit<MaintenanceTask, 'id'>) => void;
  onToggleTaskStatus: (id: string) => void;
  onInitiateBackwash: () => void;
  openAddTaskInitially?: boolean;
}

export default function MaintenanceTab({
  tasks,
  metrics,
  onAddTask,
  onToggleTaskStatus,
  onInitiateBackwash,
  openAddTaskInitially = false
}: MaintenanceTabProps) {
  const [showAddForm, setShowAddForm] = useState(openAddTaskInitially);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Filter' | 'Pump' | 'Tank' | 'Valve' | 'General'>('Filter');
  const [technician, setTechnician] = useState('');
  const [date, setDate] = useState('2026-07-06');
  const [description, setDescription] = useState('');

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'All' | 'Filter' | 'Pump' | 'Tank' | 'Valve' | 'General'>('All');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !technician) return;

    onAddTask({
      title,
      category,
      technician,
      date,
      description: description || 'No further description added.',
      status: 'Pending'
    });

    // Reset Form
    setTitle('');
    setCategory('Filter');
    setTechnician('');
    setDate('2026-07-06');
    setDescription('');
    setShowAddForm(false);
  };

  const filteredTasks = tasks.filter(task => {
    if (activeCategoryFilter === 'All') return true;
    return task.category === activeCategoryFilter;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Filter': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Pump': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Tank': return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'Valve': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-brand-secondary-container/50 text-brand-on-secondary-container border-brand-outline-variant/10';
    }
  };

  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const pendingCount = tasks.filter(t => t.status === 'Pending').length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-extrabold text-2xl text-brand-on-background tracking-tight">Maintenance Registry</h2>
          <p className="text-xs sm:text-sm text-brand-on-surface-variant font-medium mt-0.5">
            Log system checkups, clean filters, and trace scheduled mechanical interventions.
          </p>
        </div>
        
        {/* Toggle Form Button */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-container text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 self-start sm:self-auto select-none"
        >
          <Plus className={`w-4 h-4 transition-transform duration-200 ${showAddForm ? 'rotate-45' : ''}`} />
          {showAddForm ? 'Hide Creator' : 'Register Task'}
        </button>
      </div>

      {/* Task Summary Grid */}
      <section className="grid grid-cols-3 gap-4">
        <div className="bg-brand-surface-lowest p-4 rounded-xl border border-brand-outline-variant/15 text-center shadow-[0_4px_16px_rgba(42,157,143,0.03)]">
          <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Total Actions</p>
          <p className="text-xl sm:text-2xl font-extrabold text-brand-on-surface mt-1">{tasks.length}</p>
        </div>
        <div className="bg-brand-surface-lowest p-4 rounded-xl border border-brand-outline-variant/15 text-center shadow-[0_4px_16px_rgba(42,157,143,0.03)]">
          <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Pending</p>
          <p className="text-xl sm:text-2xl font-extrabold text-brand-primary mt-1">{pendingCount}</p>
        </div>
        <div className="bg-brand-surface-lowest p-4 rounded-xl border border-brand-outline-variant/15 text-center shadow-[0_4px_16px_rgba(42,157,143,0.03)]">
          <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Completed</p>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-700 mt-1">{completedCount}</p>
        </div>
      </section>

      {/* Quick Interactive Actions Collapsible Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Task List - 8 Cols */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Creator form if expanded */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                className="bg-brand-surface-lowest p-5 sm:p-6 rounded-2xl border border-brand-outline-variant/20 shadow-lg overflow-hidden"
              >
                <h3 className="font-extrabold text-base text-brand-on-background mb-4 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-brand-primary" />
                  New Maintenance Registration
                </h3>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Task Title */}
                    <div>
                      <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                        Task Name *
                      </label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Purge intake sludge tank" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                      />
                    </div>

                    {/* Category Selector */}
                    <div>
                      <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                        Category
                      </label>
                      <select 
                        value={category}
                        onChange={(e) => setCategory(e.target.value as any)}
                        className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                      >
                        <option value="Filter">Filter Cleaning & UVR</option>
                        <option value="Pump">Pumping & Hydraulics</option>
                        <option value="Tank">Tank Purity & Silt</option>
                        <option value="Valve">Solvent Valves</option>
                        <option value="General">General System Checkup</option>
                      </select>
                    </div>

                    {/* Technician Name */}
                    <div>
                      <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                        Assigned Technician *
                      </label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Marcus Chen" 
                        value={technician}
                        onChange={(e) => setTechnician(e.target.value)}
                        className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                      />
                    </div>

                    {/* Target Date */}
                    <div>
                      <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                        Scheduled Date
                      </label>
                      <input 
                        type="date" 
                        required 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                      />
                    </div>

                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-[11px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1.5">
                      Task Guidelines & Notes
                    </label>
                    <textarea 
                      placeholder="Specify valve settings, chemical buffer amounts, or target parts..." 
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full text-xs font-medium p-3 rounded-xl border border-brand-outline-variant/50 focus:border-brand-primary focus:outline-none bg-brand-surface-low"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-end gap-2.5 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 text-xs font-bold text-brand-on-surface-variant hover:bg-brand-surface-low rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="px-4 py-2 bg-brand-primary hover:bg-brand-primary-container text-white font-bold text-xs rounded-xl shadow-md transition-all"
                    >
                      Commit Task
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Tasks list & filter tabs */}
          <div className="bg-brand-surface-lowest p-5 sm:p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="font-extrabold text-base text-brand-on-background">Activity Registry</h3>
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Filter', 'Pump', 'Tank', 'Valve', 'General'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                      activeCategoryFilter === cat
                        ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                        : 'bg-brand-surface-low border-transparent text-brand-on-surface-variant hover:border-brand-outline-variant/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Task Item list */}
            <div className="space-y-4">
              {filteredTasks.length === 0 ? (
                <div className="p-8 text-center border-2 border-dashed border-brand-surface-container rounded-2xl">
                  <p className="text-xs text-brand-on-surface-variant font-medium">No registered tasks under filter "{activeCategoryFilter}"</p>
                </div>
              ) : (
                filteredTasks.map((task) => {
                  const isCompleted = task.status === 'Completed';

                  return (
                    <motion.div 
                      key={task.id} 
                      layout
                      className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative ${
                        isCompleted 
                          ? 'bg-brand-surface-low/50 border-brand-surface-container opacity-75' 
                          : 'bg-brand-surface-lowest border-brand-outline-variant/15 hover:border-brand-primary/30 shadow-sm'
                      }`}
                    >
                      <div className="space-y-2 min-w-0">
                        {/* Title and Badge */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide uppercase border ${getCategoryColor(task.category)}`}>
                            {task.category}
                          </span>
                          <h4 className={`text-xs font-bold text-brand-on-surface truncate ${isCompleted ? 'line-through text-brand-on-surface-variant' : ''}`}>
                            {task.title}
                          </h4>
                        </div>

                        {/* Description */}
                        <p className="text-[11px] text-brand-on-surface-variant font-medium leading-relaxed max-w-xl">
                          {task.description}
                        </p>

                        {/* Metadata Row */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] text-brand-on-surface-variant/80 font-semibold pt-1">
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-brand-primary" />
                            {task.technician}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                            Target: {task.date}
                          </span>
                        </div>
                      </div>

                      {/* Interactive complete toggle button */}
                      <button
                        onClick={() => onToggleTaskStatus(task.id)}
                        className={`sm:shrink-0 px-3.5 py-1.5 rounded-xl border text-[10px] font-extrabold uppercase tracking-wide transition-all flex items-center justify-center gap-1.5 select-none self-start sm:self-center ${
                          isCompleted
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-brand-surface-low border-brand-outline-variant/30 text-brand-on-surface hover:bg-brand-primary hover:border-brand-primary hover:text-white'
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Completed
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-primary group-hover:text-white" />
                            Resolve Task
                          </>
                        )}
                      </button>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* System Health Calibration & Stats - 4 Cols */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Hydraulic Backwash Info Card */}
          <div className="bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)]">
            <h3 className="font-extrabold text-base text-brand-on-background mb-4">UVR Membrane Status</h3>
            
            <div className="relative w-full h-3 bg-brand-surface-container rounded-full overflow-hidden mb-3">
              <motion.div 
                className="bg-brand-primary h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${metrics.membraneIntegrity}%` }}
                transition={{ duration: 1 }}
              />
            </div>
            
            <div className="flex justify-between items-center text-xs font-semibold text-brand-on-surface-variant">
              <span>Integrity: {metrics.membraneIntegrity}%</span>
              <span className="text-emerald-700">Optimal Range</span>
            </div>

            <div className="mt-5 space-y-3.5 border-t border-brand-surface-container pt-4">
              <p className="text-[11px] text-brand-on-surface-variant leading-relaxed">
                Regular hydraulic backwashing maintains optimal membrane porosity, lifting pressure differential limits, and extending the UV filters' lifespans.
              </p>
              
              <button
                id="backwash-init-tab-btn"
                onClick={onInitiateBackwash}
                className="w-full py-3 bg-brand-primary/10 border border-brand-primary/20 hover:bg-brand-primary hover:text-white text-brand-primary rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 select-none"
              >
                <RefreshCw className="w-4 h-4 animate-spin-slow" />
                Trigger Backwash Cycle
              </button>
            </div>
          </div>

          {/* Quick Technical Information Block */}
          <div className="p-5 rounded-2xl bg-brand-primary-container/20 border border-brand-primary/10 relative overflow-hidden">
            <div className="absolute right-3 top-3 opacity-15">
              <Activity className="w-16 h-16 text-brand-primary" />
            </div>
            <h4 className="font-extrabold text-xs text-brand-primary uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <Activity className="w-4 h-4" />
              Automated Micro-Actions
            </h4>
            <ul className="text-xs text-brand-on-surface-variant space-y-2 font-medium">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                UVR backwash initiates every 1500L
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                Anti-scaling dosing: active (0.1mg/L)
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                Pressure relief valves calibrated 24h ago
              </li>
            </ul>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

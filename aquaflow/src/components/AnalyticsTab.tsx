/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Droplet, 
  DollarSign, 
  Target, 
  ChevronRight, 
  Sparkles, 
  Beaker, 
  Wind, 
  ShieldCheck, 
  Download, 
  Filter 
} from 'lucide-react';
import { DailyFlow } from '../types';
import { hourlyFlowData, filterQualityHistory } from '../data';

interface AnalyticsTabProps {
  weeklyFlow: DailyFlow[];
}

export default function AnalyticsTab({ weeklyFlow }: AnalyticsTabProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<'all' | 'collected' | 'reused'>('all');

  const totalWeeklyCollected = weeklyFlow.reduce((acc, curr) => acc + curr.collected, 0);
  const totalWeeklyReused = weeklyFlow.reduce((acc, curr) => acc + curr.reused, 0);
  const averageEfficiency = Math.round((totalWeeklyReused / totalWeeklyCollected) * 100);

  // SVG parameters for hourly flow line chart
  const paddingX = 40;
  const paddingY = 30;
  const width = 600;
  const height = 180;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  // Max value in hourly flow is 40
  const maxVal = 45;

  const pointsCollected = hourlyFlowData.map((data, index) => {
    const x = paddingX + (index / (hourlyFlowData.length - 1)) * chartWidth;
    const y = height - paddingY - (data.collected / maxVal) * chartHeight;
    return { x, y, ...data };
  });

  const pointsReused = hourlyFlowData.map((data, index) => {
    const x = paddingX + (index / (hourlyFlowData.length - 1)) * chartWidth;
    const y = height - paddingY - (data.reused / maxVal) * chartHeight;
    return { x, y, ...data };
  });

  const pathCollected = pointsCollected.reduce((acc, p, idx) => {
    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const pathReused = pointsReused.reduce((acc, p, idx) => {
    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  // Grid lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    return height - paddingY - ratio * chartHeight;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Title */}
      <div>
        <h2 className="font-extrabold text-2xl text-brand-on-background tracking-tight">Water Analytics & Trends</h2>
        <p className="text-xs sm:text-sm text-brand-on-surface-variant font-medium mt-0.5">
          Review dynamic flow patterns, recycling efficiency, and water purity logs.
        </p>
      </div>

      {/* Hero Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-brand-surface-lowest p-4 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
            <Droplet className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Total Saving</p>
            <p className="text-lg font-extrabold text-brand-primary mt-0.5">14,200 L</p>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
              +15% vs last month
            </span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-brand-surface-lowest p-4 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
            <TrendingUp className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Efficiency</p>
            <p className="text-lg font-extrabold text-emerald-800 mt-0.5">{averageEfficiency}%</p>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
              Optimal system ratio
            </span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-brand-surface-lowest p-4 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-100 flex items-center justify-center text-sky-800 shrink-0">
            <Target className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Active Target</p>
            <p className="text-lg font-extrabold text-sky-800 mt-0.5">500 L / day</p>
            <span className="text-[10px] text-sky-600 font-bold flex items-center gap-0.5 mt-0.5">
              88% Daily achievement
            </span>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-brand-surface-lowest p-4 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 shrink-0">
            <DollarSign className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider">Utility Savings</p>
            <p className="text-lg font-extrabold text-amber-800 mt-0.5">$184.20</p>
            <span className="text-[10px] text-brand-on-surface-variant/80 font-bold flex items-center gap-0.5 mt-0.5">
              Estimated this quarter
            </span>
          </div>
        </div>
      </section>

      {/* Hourly Flow Patterns Line Chart */}
      <div className="bg-brand-surface-lowest p-5 sm:p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background">Diurnal Greywater Production</h3>
            <p className="text-xs text-brand-on-surface-variant mt-0.5">Real-time water volumes per 24-hour cycle peak</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveMetric('all')} 
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeMetric === 'all' ? 'bg-brand-primary text-white' : 'bg-brand-surface-low text-brand-on-surface-variant'}`}
            >
              All Data
            </button>
            <button 
              onClick={() => setActiveMetric('collected')} 
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeMetric === 'collected' ? 'bg-brand-primary text-white' : 'bg-brand-surface-low text-brand-on-surface-variant'}`}
            >
              Collected
            </button>
            <button 
              onClick={() => setActiveMetric('reused')} 
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeMetric === 'reused' ? 'bg-brand-primary text-white' : 'bg-brand-surface-low text-brand-on-surface-variant'}`}
            >
              Reused
            </button>
          </div>
        </div>

        {/* SVG Line Chart Container */}
        <div className="w-full overflow-x-auto select-none">
          <div className="min-w-[600px] h-[190px] relative">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
              {/* Y Axis Grid Lines */}
              {gridLines.map((y, idx) => (
                <line 
                  key={idx} 
                  x1={paddingX} 
                  y1={y} 
                  x2={width - paddingX} 
                  y2={y} 
                  stroke="var(--color-brand-surface-container)" 
                  strokeWidth="1" 
                  strokeDasharray="4 4" 
                />
              ))}

              {/* Paths */}
              {(activeMetric === 'all' || activeMetric === 'collected') && (
                <motion.path
                  d={pathCollected}
                  fill="none"
                  stroke="var(--color-brand-primary)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                />
              )}

              {(activeMetric === 'all' || activeMetric === 'reused') && (
                <motion.path
                  d={pathReused}
                  fill="none"
                  stroke="var(--color-brand-primary-fixed-dim)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, ease: 'easeInOut', delay: 0.2 }}
                />
              )}

              {/* Data Node Dots */}
              {(activeMetric === 'all' || activeMetric === 'collected') && pointsCollected.map((p, idx) => (
                <g key={`col-${idx}`} className="group/dot">
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r="5" 
                    fill="var(--color-brand-primary)" 
                    stroke="white" 
                    strokeWidth="2" 
                    className="cursor-pointer transition-all hover:r-7" 
                  />
                  <title>{`Collected: ${p.collected}L at ${p.time}`}</title>
                </g>
              ))}

              {(activeMetric === 'all' || activeMetric === 'reused') && pointsReused.map((p, idx) => (
                <g key={`reu-${idx}`} className="group/dot">
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r="5" 
                    fill="var(--color-brand-primary-fixed-dim)" 
                    stroke="white" 
                    strokeWidth="2" 
                    className="cursor-pointer transition-all hover:r-7" 
                  />
                  <title>{`Reused: ${p.reused}L at ${p.time}`}</title>
                </g>
              ))}

              {/* Time X labels */}
              {hourlyFlowData.map((d, index) => {
                const x = paddingX + (index / (hourlyFlowData.length - 1)) * (width - paddingX * 2);
                return (
                  <text 
                    key={index} 
                    x={x} 
                    y={height - 8} 
                    textAnchor="middle" 
                    className="text-[10px] font-bold fill-brand-on-surface-variant font-sans tracking-wide uppercase"
                  >
                    {d.time}
                  </text>
                );
              })}

              {/* Y Axis Reference Labels */}
              <text x={10} y={paddingY} className="text-[10px] font-extrabold fill-brand-on-surface-variant/70">40L</text>
              <text x={10} y={height / 2} className="text-[10px] font-extrabold fill-brand-on-surface-variant/70">20L</text>
              <text x={10} y={height - paddingY} className="text-[10px] font-extrabold fill-brand-on-surface-variant/70">0L</text>
            </svg>
          </div>
        </div>

        <div className="flex justify-between items-center mt-3 pt-3 border-t border-brand-surface-container text-xs text-brand-on-surface-variant">
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
              Collected (Teal Line)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-primary-fixed-dim" />
              Reused (Light Teal Line)
            </span>
          </div>
          <p className="font-medium text-[11px] hidden sm:block">Laundry and morning showers represent peak surges (08:00 & 18:00)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Quality Controls */}
        <div className="bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)]">
          <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background mb-1">Water Quality Parameters</h3>
          <p className="text-xs text-brand-on-surface-variant mb-5">Sub-purity and sanitization levels of active chambers</p>

          <div className="grid grid-cols-2 gap-3.5">
            {filterQualityHistory.map((item, idx) => {
              const getQualityIcon = (iconName: string) => {
                switch (iconName) {
                  case 'sparkles': return <Sparkles className="w-5 h-5 text-emerald-600" />;
                  case 'beaker': return <Beaker className="w-5 h-5 text-sky-600" />;
                  case 'wind': return <Wind className="w-5 h-5 text-teal-600" />;
                  default: return <ShieldCheck className="w-5 h-5 text-brand-primary" />;
                }
              };

              return (
                <div key={idx} className="p-4 rounded-xl bg-brand-surface-low border border-brand-surface-container-high flex flex-col justify-between h-28">
                  <div className="flex justify-between items-start">
                    <span className="p-1.5 rounded-lg bg-white shadow-sm border border-brand-surface-container-high">
                      {getQualityIcon(item.icon)}
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 font-extrabold text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                      {item.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wider">{item.test}</p>
                    <p className="font-extrabold text-base text-brand-on-surface mt-0.5">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily flow logs table */}
        <div className="bg-brand-surface-lowest p-6 rounded-2xl border border-brand-outline-variant/15 shadow-[0_4px_16px_rgba(42,157,143,0.04)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-extrabold text-base sm:text-lg text-brand-on-background">Weekly Log Records</h3>
              <button className="p-1.5 rounded-lg hover:bg-brand-surface-low text-brand-on-surface-variant transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-brand-on-surface-variant mb-5">Flow volumes tracked by primary digital flow meters</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-brand-on-surface-variant font-medium">
                <thead>
                  <tr className="border-b border-brand-surface-container-high pb-2">
                    <th className="py-2.5 font-extrabold text-brand-on-surface uppercase tracking-wider text-[10px]">Day</th>
                    <th className="py-2.5 font-extrabold text-brand-on-surface uppercase tracking-wider text-[10px]">Collected</th>
                    <th className="py-2.5 font-extrabold text-brand-on-surface uppercase tracking-wider text-[10px]">Reused</th>
                    <th className="py-2.5 font-extrabold text-brand-on-surface uppercase tracking-wider text-[10px] text-right">Recycled Ratio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-surface-container">
                  {weeklyFlow.map((flow) => {
                    const ratio = Math.round((flow.reused / flow.collected) * 100);
                    const isSelected = selectedDay === flow.day;

                    return (
                      <tr 
                        key={flow.day} 
                        onClick={() => setSelectedDay(isSelected ? null : flow.day)}
                        className={`cursor-pointer transition-colors ${isSelected ? 'bg-brand-primary/10' : 'hover:bg-brand-surface-low'}`}
                      >
                        <td className="py-3 font-bold text-brand-on-surface">{flow.day}</td>
                        <td className="py-3">{flow.collected} Liters</td>
                        <td className="py-3">{flow.reused} Liters</td>
                        <td className={`py-3 text-right font-bold ${ratio >= 85 ? 'text-brand-primary' : 'text-brand-on-surface'}`}>
                          {ratio}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-[10px] text-brand-on-surface-variant/80 italic mt-4 text-center border-t border-brand-surface-container pt-3">
            Click rows to highlight particular daily recycled flow variables.
          </div>
        </div>

      </div>
    </motion.div>
  );
}

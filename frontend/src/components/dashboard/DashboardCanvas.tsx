"use client";
import React from 'react';
import { DashboardResponse } from '@/lib/types';
import ChartRenderer from './ChartRenderer';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

const KPI_ICONS = [
  <path key="0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
  <path key="1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  <path key="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
  <path key="3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
];

const KPI_COLORS = [
  { from: '#3b82f6', to: '#8b5cf6', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)' },
  { from: '#10b981', to: '#3b82f6', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)' },
  { from: '#f59e0b', to: '#ef4444', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
  { from: '#8b5cf6', to: '#ec4899', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
];

export default function DashboardCanvas({ dashboard }: { dashboard: DashboardResponse | null }) {
  if (!dashboard) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-slate-600 h-64 rounded-2xl border border-dashed border-blue-500/10 mt-8">
        <svg className="w-10 h-10 mb-3 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        <p className="text-sm">Ask a question to generate your dashboard</p>
      </div>
    );
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="w-full mt-6 flex flex-col gap-6">

      {/* Header */}
      <motion.div variants={item} className="flex items-start justify-between pb-4 border-b border-blue-500/10">
        <div>
          <h2 className="text-2xl font-bold text-white text-glow">{dashboard.title}</h2>
          {dashboard.subtitle && <p className="text-slate-500 text-sm mt-1">{dashboard.subtitle}</p>}
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
          <span className="text-xs text-emerald-400 font-medium">Generated</span>
        </div>
      </motion.div>

      {/* KPI Cards */}
      {dashboard.kpi_cards && dashboard.kpi_cards.length > 0 && (
        <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {dashboard.kpi_cards.map((kpi, idx) => {
            const color = KPI_COLORS[idx % KPI_COLORS.length];
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative rounded-2xl p-5 overflow-hidden transition-all duration-300 group"
                style={{ background: color.bg, border: `1px solid ${color.border}` }}
              >
                {/* Gradient orb */}
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-20 blur-xl"
                  style={{ background: `linear-gradient(135deg, ${color.from}, ${color.to})` }} />

                <div className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{kpi.title}</p>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${color.from}22, ${color.to}22)` }}>
                      <svg className="w-3.5 h-3.5" fill="none" stroke={color.from} viewBox="0 0 24 24">
                        {KPI_ICONS[idx % KPI_ICONS.length]}
                      </svg>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white font-mono tracking-tight">{kpi.value}</p>
                  {kpi.description && (
                    <p className="text-xs mt-2 font-medium" style={{ color: color.from }}>{kpi.description}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Insights */}
      {dashboard.insights && dashboard.insights.length > 0 && (
        <motion.div variants={item} className="relative rounded-2xl p-5 overflow-hidden"
          style={{ background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.15)' }}>
          <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-2xl"
            style={{ background: 'linear-gradient(180deg, #3b82f6, #8b5cf6)' }} />
          <h3 className="text-sm font-semibold text-blue-300 mb-3 flex items-center gap-2 pl-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            AI Insights
          </h3>
          <ul className="space-y-2 pl-3">
            {dashboard.insights.map((insight, idx) => (
              <li key={idx} className="flex gap-2.5 text-slate-400 text-sm items-start">
                <span className="mt-1 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                <span className="leading-relaxed">{insight}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Charts */}
      <motion.div variants={item} className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
        {dashboard.charts.map((chart) => (
          <motion.div
            key={chart.id}
            variants={item}
            whileHover={{ scale: 1.005, transition: { duration: 0.2 } }}
            className={`rounded-2xl overflow-hidden transition-all duration-300 ${chart.type === 'table' ? 'xl:col-span-2' : ''}`}
            style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(59,130,246,0.12)' }}
          >
            <ChartRenderer chart={chart} />
          </motion.div>
        ))}
      </motion.div>

      {/* Follow-up suggestions */}
      {dashboard.followup_suggestions && dashboard.followup_suggestions.length > 0 && (
        <motion.div variants={item} className="flex flex-wrap gap-2 mt-2 mb-6 items-center">
          <span className="text-xs text-slate-600 font-medium mr-1 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-blue-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Try next:
          </span>
          {dashboard.followup_suggestions.map((sug, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-xs px-3.5 py-1.5 rounded-full border border-blue-500/15 bg-blue-500/5 hover:bg-blue-500/15 hover:border-blue-400/30 text-slate-400 hover:text-slate-200 transition-all duration-200"
            >
              {sug}
            </motion.button>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

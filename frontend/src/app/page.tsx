"use client";
import React, { useState } from 'react';
import Navbar from '@/components/common/Navbar';
import FileUpload from '@/components/upload/FileUpload';
import PromptBox from '@/components/prompt/PromptBox';
import DashboardCanvas from '@/components/dashboard/DashboardCanvas';
import { useDashboard } from '@/hooks/useDashboard';
import { DatasetSchema } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

// Animated background particles
function BackgroundCanvas() {
  const nodes = [
    { x: '10%', y: '20%', size: 2, delay: 0 },
    { x: '85%', y: '15%', size: 3, delay: 1.5 },
    { x: '70%', y: '60%', size: 2, delay: 3 },
    { x: '20%', y: '75%', size: 2.5, delay: 2 },
    { x: '50%', y: '40%', size: 1.5, delay: 4 },
    { x: '90%', y: '80%', size: 2, delay: 0.5 },
    { x: '35%', y: '90%', size: 3, delay: 2.5 },
    { x: '60%', y: '10%', size: 2, delay: 1 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Radial glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)' }} />

      {/* Top-left accent */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />

      {/* Bottom-right accent */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)' }} />

      {/* Floating nodes */}
      {nodes.map((n, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-400"
          style={{ left: n.x, top: n.y, width: n.size * 2, height: n.size * 2, opacity: 0.3 }}
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5 + i, delay: n.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.15), transparent)' }}
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

export default function Home() {
  const [activeDataset, setActiveDataset] = useState<DatasetSchema | null>(null);
  const { dashboard, loading, error, fetchDashboard } = useDashboard();

  const handlePromptSubmit = (query: string) => {
    if (!activeDataset) return;
    fetchDashboard(query, activeDataset.dataset_id);
  };

  return (
    <div className="min-h-screen bg-[#050a14] text-slate-200 font-sans relative">
      <BackgroundCanvas />

      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <AnimatePresence mode="wait">
            {!activeDataset ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
                className="max-w-lg mx-auto mt-16"
              >
                {/* Hero text */}
                <div className="text-center mb-10">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-medium mb-5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 pulse-dot" />
                    AI-Powered Analytics
                  </motion.div>
                  <h1 className="text-4xl font-bold text-white mb-3 leading-tight">
                    Turn Data Into
                    <span className="block bg-clip-text text-transparent"
                      style={{ backgroundImage: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
                      Instant Insights
                    </span>
                  </h1>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Upload your CSV and ask questions in plain English. Get professional dashboards in seconds.
                  </p>
                </div>

                {/* Upload card */}
                <div className="rounded-2xl p-6" style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(59,130,246,0.12)' }}>
                  <FileUpload onUploadSuccess={setActiveDataset} />
                </div>

                {/* Feature pills */}
                <div className="flex flex-wrap justify-center gap-2 mt-6">
                  {['Natural Language Queries', 'Auto Chart Selection', 'KPI Cards', 'AI Insights'].map((f) => (
                    <span key={f} className="text-xs px-3 py-1 rounded-full border border-slate-800 text-slate-600 bg-slate-900/40">
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {/* Dataset info bar */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between mb-6 px-4 py-3 rounded-xl"
                  style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(59,130,246,0.12)' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-600 uppercase tracking-wider">Active Dataset</p>
                      <p className="text-sm font-semibold text-slate-200">{activeDataset.filename}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-600 uppercase tracking-wider">Rows</p>
                      <p className="text-sm font-bold text-blue-400 font-mono">{activeDataset.row_count.toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => setActiveDataset(null)}
                      className="text-xs px-3 py-1.5 rounded-lg border border-slate-700/50 text-slate-500 hover:text-slate-300 hover:border-slate-600 transition-all"
                    >
                      Change
                    </button>
                  </div>
                </motion.div>

                <PromptBox onSubmit={handlePromptSubmit} loading={loading} />

                {error ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 p-5 rounded-2xl my-6"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                  >
                    <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-red-400">Error Generating Dashboard</p>
                      <p className="text-xs text-red-400/70 mt-1">{error}</p>
                    </div>
                  </motion.div>
                ) : (
                  <DashboardCanvas dashboard={dashboard} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

"use client";
import React, { useRef, useState } from 'react';
import { useDatasets } from '@/hooks/useDatasets';
import { DatasetSchema } from '@/lib/types';
import { motion } from 'framer-motion';

export default function FileUpload({ onUploadSuccess }: { onUploadSuccess: (dataset: DatasetSchema) => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { handleUpload, loading, error } = useDatasets();
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.csv')) { alert("Please upload a CSV file"); return; }
      const data = await handleUpload(file);
      if (data) onUploadSuccess(data);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.name.endsWith('.csv')) {
      const data = await handleUpload(file);
      if (data) onUploadSuccess(data);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center"
    >
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative w-full rounded-2xl p-8 flex flex-col items-center gap-4 transition-all duration-300 cursor-pointer
          ${isDragging
            ? 'border-2 border-blue-400 bg-blue-500/10 glow-blue'
            : 'border border-dashed border-blue-500/30 bg-slate-900/60 hover:border-blue-400/50 hover:bg-slate-900/80'
          }`}
        onClick={() => fileInputRef.current?.click()}
      >
        {/* Animated corner accents */}
        <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500/60 rounded-tl-xl" />
        <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-blue-500/60 rounded-tr-xl" />
        <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-blue-500/60 rounded-bl-xl" />
        <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-500/60 rounded-br-xl" />

        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
          <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>

        <div className="text-center">
          <p className="text-white font-semibold text-base">Drop your CSV file here</p>
          <p className="text-slate-500 text-sm mt-1">or click to browse your files</p>
        </div>

        <input type="file" accept=".csv" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
          disabled={loading}
          className="relative px-7 py-2.5 rounded-xl font-semibold text-sm text-white overflow-hidden disabled:opacity-50 transition-all"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
        >
          <span className="relative z-10">{loading ? 'Uploading...' : 'Select CSV File'}</span>
          <span className="absolute inset-0 shimmer" />
        </motion.button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 w-full my-5">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        <span className="text-xs text-slate-600 uppercase tracking-widest">or</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      </div>

      {/* Demo button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={async () => {
          const { loadDefaultDataset } = await import('@/lib/api');
          try {
            const data = await loadDefaultDataset();
            if (data) onUploadSuccess(data);
          } catch (e: any) {
            alert(e.message || "Failed to load default dataset.");
          }
        }}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl border border-blue-500/20 bg-slate-900/60 hover:bg-blue-500/10 hover:border-blue-400/40 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 disabled:opacity-50 group"
      >
        <svg className="w-4 h-4 text-blue-400 group-hover:text-blue-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        Load Amazon Sales Demo
        <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono">25K rows</span>
      </motion.button>

      {error && (
        <p className="text-red-400 mt-4 text-sm flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          {error}
        </p>
      )}
    </motion.div>
  );
}

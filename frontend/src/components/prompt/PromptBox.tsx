"use client";
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTIONS = [
  "Show revenue by region as a pie chart",
  "Top 10 products by sales volume",
  "Monthly sales trend for last year",
  "Compare payment methods by order count",
];

export default function PromptBox({ onSubmit, loading }: { onSubmit: (prompt: string) => void; loading: boolean }) {
  const [prompt, setPrompt] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    onSubmit(prompt);
  };

  const handleSuggestion = (s: string) => {
    setPrompt(s);
    inputRef.current?.focus();
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-6 space-y-3">
      {/* Input */}
      <form onSubmit={handleSubmit} className="relative">
        <div className={`relative rounded-2xl transition-all duration-300 ${focused ? 'glow-blue' : ''}`}
          style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.1))', padding: '1px' }}>
          <div className="relative flex items-center rounded-2xl bg-[#0a1628] overflow-hidden">
            {/* Icon */}
            <div className="pl-4 pr-2 flex-shrink-0">
              <svg className={`w-5 h-5 transition-colors duration-300 ${focused ? 'text-blue-400' : 'text-slate-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>

            <input
              ref={inputRef}
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Ask anything about your data..."
              className="flex-1 py-4 pr-4 bg-transparent text-slate-100 text-base outline-none placeholder-slate-600"
              disabled={loading}
            />

            {/* Submit button */}
            <div className="pr-3">
              <motion.button
                type="submit"
                disabled={loading || !prompt.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white disabled:opacity-40 overflow-hidden transition-all"
                style={{ background: loading ? 'rgba(59,130,246,0.3)' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Generate</span>
                  </>
                )}
                {!loading && <span className="absolute inset-0 shimmer" />}
              </motion.button>
            </div>
          </div>
        </div>
      </form>

      {/* Suggestions */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-wrap gap-2"
          >
            {SUGGESTIONS.map((s, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSuggestion(s)}
                className="text-xs px-3 py-1.5 rounded-full border border-blue-500/15 bg-blue-500/5 hover:bg-blue-500/15 hover:border-blue-400/30 text-slate-400 hover:text-slate-200 transition-all duration-200"
              >
                {s}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

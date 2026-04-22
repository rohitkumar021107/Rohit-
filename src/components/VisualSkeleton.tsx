import React from 'react';
import { motion } from 'motion/react';

export default function VisualSkeleton({ type }: { type: 'card' | 'list' | 'stat' }) {
  if (type === 'stat') {
    return (
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative group">
        <div className="w-12 h-12 bg-slate-100 rounded-2xl mb-4 animate-pulse" />
        <div className="h-8 w-1/2 bg-slate-50 rounded-lg mb-2 animate-pulse" />
        <div className="h-4 w-1/3 bg-slate-50 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 animate-pulse flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-50 rounded w-1/4" />
              <div className="h-3 bg-slate-50 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm animate-pulse space-y-4">
      <div className="h-[200px] bg-slate-50 rounded-3xl" />
      <div className="h-6 bg-slate-50 rounded w-3/4" />
      <div className="h-4 bg-slate-50 rounded w-full" />
    </div>
  );
}

'use client';

import React from 'react';
import { useInventory } from '@/context/InventoryContext';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ToastContainer() {
  const { toasts, dismissToast } = useInventory();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-24 inset-x-3 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 flex flex-col gap-2 sm:max-w-md sm:w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto p-3.5 sm:p-4 rounded-2xl ios-liquid-modal flex items-start gap-3 transform transition-all duration-300 animate-in slide-in-from-bottom sm:slide-in-from-right',
            toast.type === 'success' && 'border-emerald-200 text-slate-800',
            toast.type === 'error' && 'border-rose-200 text-slate-800',
            toast.type === 'info' && 'border-blue-200 text-slate-800'
          )}
        >
          {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
          {toast.type === 'error' && <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
          {toast.type === 'info' && <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />}

          <div className="flex-1 min-w-0">
            <h4 className="text-xs sm:text-sm font-semibold text-slate-900">{toast.title}</h4>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">{toast.message}</p>
          </div>

          <button
            onClick={() => dismissToast(toast.id)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-white/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

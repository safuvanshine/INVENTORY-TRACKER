'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Smartphone, X } from 'lucide-react';

export function MobileRotateHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isMobilePortrait =
      window.innerWidth < 768 && window.innerHeight > window.innerWidth;

    if (!isMobilePortrait) return;

    const showTimer = window.setTimeout(() => {
      setVisible(true);
    }, 600);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 5200);

    const handleOrientationOrResize = () => {
      if (window.innerWidth > window.innerHeight || window.innerWidth >= 768) {
        setVisible(false);
      }
    };

    window.addEventListener('resize', handleOrientationOrResize);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener('resize', handleOrientationOrResize);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden fixed top-[74px] inset-x-3 z-[60] pointer-events-none flex justify-center"
        >
          <div className="pointer-events-auto max-w-sm w-full rounded-2xl bg-[#0f172a]/95 backdrop-blur-xl text-white border border-[#fed65b]/40 shadow-[0_14px_34px_rgba(15,23,42,0.32)] px-3.5 py-2.5 flex items-center gap-3">
            {/* Animated Rotating Phone Icon */}
            <div className="w-9 h-9 rounded-xl bg-[#fed65b]/15 border border-[#fed65b]/40 flex items-center justify-center shrink-0">
              <motion.div
                animate={{ rotate: [0, -90, -90, 0] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <Smartphone className="w-4 h-4 text-[#fed65b]" />
              </motion.div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#fed65b] font-headline leading-tight">
                Better Viewing Experience
              </p>
              <p className="text-[11px] text-slate-200 leading-snug mt-0.5">
                For a better experience, rotate your phone sideways to landscape mode.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Dismiss tip"
              className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

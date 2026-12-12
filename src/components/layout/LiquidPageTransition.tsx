'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import Lenis from 'lenis';

export function LiquidPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/gold';
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Apple-like smooth scrolling with visibility pause/resume (prevents wake lag after minimize)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      prevent: (node: HTMLElement) =>
        node.classList.contains('custom-scrollbar') ||
        Boolean(node.closest('.custom-scrollbar'))
    });

    lenisRef.current = lenis;

    let rafId = 0;
    let isRunning = false;

    const raf = (time: number) => {
      if (!isRunning) return;
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    const startLoop = () => {
      if (isRunning) return;
      isRunning = true;
      lenis.start();
      rafId = window.requestAnimationFrame(raf);
    };

    const stopLoop = () => {
      isRunning = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lenis.stop();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.documentElement.classList.add('app-paused');
        stopLoop();
      } else {
        document.documentElement.classList.remove('app-paused');
        // Resume cleanly on next frame so browser finishes painting before smooth scroll ticks
        window.requestAnimationFrame(() => {
          if (!document.hidden) startLoop();
        });
      }
    };

    if (!document.hidden) {
      startLoop();
    } else {
      document.documentElement.classList.add('app-paused');
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.documentElement.classList.remove('app-paused');
      stopLoop();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset workspace scroll position to top when switching routes
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (wrapperRef.current) {
      wrapperRef.current.scrollTop = 0;
    }
  }, [pathname]);

  return (
    <div
      ref={wrapperRef}
      id="workspace-scroll-pane"
      className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden relative z-10 pb-[calc(92px+env(safe-area-inset-bottom,0px))] md:pb-4"
    >
      <div ref={contentRef} className="min-h-full flex flex-col">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{
            opacity: 1,
            y: 0,
            transitionEnd: {
              transform: 'none'
            }
          }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="ios-glass-interface apple-stagger-reveal flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

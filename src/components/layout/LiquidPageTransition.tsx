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

  // Initialize Apple-like buttery inertia smooth scrolling strictly inside the lower workspace pane
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      prevent: (node: HTMLElement) =>
        node.classList.contains('custom-scrollbar') ||
        Boolean(node.closest('.custom-scrollbar'))
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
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
          initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
          animate={{
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transitionEnd: {
              transform: 'none',
              filter: 'none'
            }
          }}
          transition={{
            duration: 0.62,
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

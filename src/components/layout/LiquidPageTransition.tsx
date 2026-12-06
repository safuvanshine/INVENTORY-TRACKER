'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import Lenis from 'lenis';

export function LiquidPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/gold';
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Apple-like buttery inertia smooth scrolling (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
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

  // Smoothly reset scroll position when navigating between routes
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16, scale: 0.993, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      transition={{
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="ios-glass-interface apple-stagger-reveal flex-1 flex flex-col will-change-[transform,opacity,filter]"
    >
      {children}
    </motion.div>
  );
}

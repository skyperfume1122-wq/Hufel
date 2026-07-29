'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { MusicPlayer } from '@/components/layout/music-player';
import { LuxuryCursor } from '@/components/animation/gsap-animations';
import { LanguageProvider } from '@/lib/language-context';
import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <LanguageProvider>
      <LuxuryCursor />
      <Header />
      <main className="min-h-screen">{children}</main>
      <MusicPlayer />
      <Footer />
    </LanguageProvider>
  );
}

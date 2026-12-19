import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from '../data/handbookData';

gsap.registerPlugin(ScrollTrigger);

export function useChapterSpy(onChange: (chapterId: string) => void) {
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    CHAPTERS.forEach((chapter) => {
      const section = document.getElementById(chapter.id);
      if (!section) return;

      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 35%',
          end: 'bottom 35%',
          onEnter: () => onChange(chapter.id),
          onEnterBack: () => onChange(chapter.id),
        }),
      );
    });

    // Subtle chapter divider line draw (single structural accent per chapter)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ruleTweens: gsap.core.Tween[] = [];

    if (!reduceMotion) {
      document.querySelectorAll<HTMLElement>('[data-chapter-rule]').forEach((rule) => {
        const tween = gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: rule,
              start: 'top 88%',
              once: true,
            },
          },
        );
        ruleTweens.push(tween);
      });
    }

    // Fallback for browsers without CSS scroll-driven animation-timeline: scroll()
    let removeScrollFallback: (() => void) | undefined;
    if (!reduceMotion && !window.CSS?.supports?.('animation-timeline', 'scroll()')) {
      const bar = document.getElementById('scroll-progress');
      if (bar) {
        const onScroll = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          bar.style.transform = `scaleX(${pct})`;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        removeScrollFallback = () => window.removeEventListener('scroll', onScroll);
      }
    }

    return () => {
      triggers.forEach((t) => t.kill());
      ruleTweens.forEach((tw) => tw.kill());
      removeScrollFallback?.();
    };
  }, [onChange]);
}

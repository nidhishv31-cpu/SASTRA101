import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapHero(
  heroRef: RefObject<HTMLElement | null>,
  passRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const heroEl = heroRef.current;
    const passEl = passRef.current;
    if (!heroEl || !passEl) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {
      // Single orchestrated load sequence
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-stagger]', {
        opacity: 0,
        y: 18,
        duration: 0.62,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      }).from(
        passEl,
        {
          opacity: 0,
          scale: 0.94,
          rotateY: -12,
          rotateX: 5,
          duration: 0.78,
          clearProps: 'opacity,scale',
        },
        0.1,
      );

      // Subtle resting 3D pose on desktop
      gsap.set(passEl, { rotateX: 3, rotateY: -6 });

      // Gentle scroll-linked lift as hero leaves viewport
      gsap.to(passEl, {
        y: -26,
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, heroEl);

    // Smooth pointer-driven 3D tilt + holographic foil tracking
    const rotateXTo = gsap.quickTo(passEl, 'rotateX', { duration: 0.45, ease: 'power3.out' });
    const rotateYTo = gsap.quickTo(passEl, 'rotateY', { duration: 0.45, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      rotateYTo(nx * 18);
      rotateXTo(-ny * 14);

      const passRect = passEl.getBoundingClientRect();
      const mx = ((e.clientX - passRect.left) / passRect.width) * 100;
      const my = ((e.clientY - passRect.top) / passRect.height) * 100;
      passEl.style.setProperty('--mx', `${Math.max(0, Math.min(100, mx))}%`);
      passEl.style.setProperty('--my', `${Math.max(0, Math.min(100, my))}%`);
    };

    const onPointerLeave = () => {
      rotateXTo(3);
      rotateYTo(-6);
      passEl.style.setProperty('--mx', '72%');
      passEl.style.setProperty('--my', '24%');
    };

    heroEl.addEventListener('pointermove', onPointerMove);
    heroEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      ctx.revert();
    };
  }, [heroRef, passRef]);
}

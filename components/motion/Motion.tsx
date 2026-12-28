'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function Motion() {
  const path = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  const previous = useRef(path);

  useLayoutEffect(() => {
    const page = document.querySelector('main')!;
    const dot = cursor.current!;
    const changed = previous.current !== path;
    previous.current = path;
    if (changed) {
      page.getAnimations().forEach((a) => a.cancel());
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        page.animate(
          [
            { opacity: 0.48, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 340, easing: 'ease-out' },
        );
      }
    }
    let stopped = false;
    let revert: (() => void) | undefined;
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (stopped) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          page.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
            gsap.from(el, {
              y: 26,
              opacity: 0,
              duration: 0.68,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 94%', once: true },
            });
          });
          page.querySelectorAll<SVGPathElement>('[data-draw] path').forEach((el, i) => {
            gsap.fromTo(
              el,
              { strokeDasharray: 1, strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: 1.3,
                delay: i * 0.028,
                ease: 'power2.inOut',
                scrollTrigger: { trigger: el.ownerSVGElement!, start: 'top 90%', once: true },
              },
            );
          });
          const progress = page.querySelector('.read-progress');
          if (progress)
            gsap.to(progress, {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: page, start: 'top top', end: 'bottom bottom', scrub: true },
            });
          return () => {};
        });
        media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
          const art = page.querySelector('.landscape');
          if (art)
            gsap.to(art, {
              yPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: page,
                start: 'top top',
                end: () => '+=' + innerHeight,
                scrub: true,
              },
            });
          page.querySelectorAll<HTMLElement>('.parallax').forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -3 },
              {
                yPercent: 3,
                ease: 'none',
                scrollTrigger: {
                  trigger: el.parentElement,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            );
          });
        });
        media.add(
          '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
          () => {
            const xTo = gsap.quickTo(dot, 'x', { duration: 0.27, ease: 'power3.out' });
            const yTo = gsap.quickTo(dot, 'y', { duration: 0.27, ease: 'power3.out' });
            let magnet: HTMLElement | null = null;
            const reset = () => {
              if (magnet)
                gsap.to(magnet, {
                  x: 0,
                  y: 0,
                  duration: 0.38,
                  overwrite: 'auto',
                  ease: 'power3.out',
                  clearProps: 'transform',
                });
              magnet = null;
            };
            const move = (e: PointerEvent) => {
              if (e.pointerType === 'touch' || !(e.target instanceof Element)) return;
              const anchor = e.target.closest<HTMLElement>('[data-magnet]');
              if (magnet !== anchor) reset();
              magnet = anchor;
              if (anchor) {
                const box = anchor.getBoundingClientRect();
                gsap.to(anchor, {
                  x: (e.clientX - box.left - box.width / 2) * 0.16,
                  y: (e.clientY - box.top - box.height / 2) * 0.18,
                  duration: 0.24,
                  overwrite: 'auto',
                });
              }
              const control = !!e.target.closest('a,button,summary,input,select');
              dot.classList.toggle('over', control);
              dot.hidden = !e.target.closest('.hero,.project-image,.art-studio') || control;
              xTo(e.clientX);
              yTo(e.clientY);
            };
            const hide = () => {
              dot.hidden = true;
              reset();
            };
            document.addEventListener('pointermove', move);
            document.documentElement.addEventListener('pointerleave', hide);
            window.addEventListener('blur', hide);
            window.addEventListener('scroll', hide, { passive: true });
            return () => {
              document.removeEventListener('pointermove', move);
              document.documentElement.removeEventListener('pointerleave', hide);
              window.removeEventListener('blur', hide);
              window.removeEventListener('scroll', hide);
              if (magnet) {
                gsap.killTweensOf(magnet);
                magnet.style.removeProperty('transform');
              }
              dot.hidden = true;
            };
          },
        );
        ScrollTrigger.refresh();
        revert = () => media.revert();
      },
    );
    return () => {
      stopped = true;
      revert?.();
    };
  }, [path]);
  return <div className="custom-cursor" ref={cursor} hidden aria-hidden="true" />;
}

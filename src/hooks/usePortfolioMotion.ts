import { useEffect, useRef, useState } from 'react';
import type { ProfileMetric } from '../data/portfolioData';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(ratio);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return progress;
}

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window) || sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

export function useTypewriter(phrases: readonly string[]): string {
  const [text, setText] = useState<string>(phrases[0] ?? '');

  useEffect(() => {
    if (phrases.length === 0 || prefersReducedMotion()) {
      return;
    }

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;
    let timerId: number | undefined;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (deleting) {
        charIdx -= 1;
        setText(current.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          timerId = window.setTimeout(tick, 280);
          return;
        }
        timerId = window.setTimeout(tick, 28);
      } else {
        charIdx += 1;
        setText(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 2200);
          return;
        }
        timerId = window.setTimeout(tick, 45);
      }
    };

    timerId = window.setTimeout(tick, 2400);

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [phrases]);

  return text;
}

export function useMetricCountUp(metrics: ProfileMetric[]) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasCountedRef = useRef(false);
  const [displayValues, setDisplayValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      metrics.map((m) => [
        m.id,
        `${m.decimals > 0 ? m.target.toFixed(m.decimals) : String(m.target)}${m.suffix}`,
      ])
    )
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window) || prefersReducedMotion()) {
      return;
    }

    let frameId: number | undefined;

    const runAnimation = () => {
      if (hasCountedRef.current) return;
      hasCountedRef.current = true;
      const duration = 700;
      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);

        if (t < 1) {
          const next: Record<string, string> = {};
          metrics.forEach((m) => {
            const val = m.target * (0.4 + 0.6 * eased);
            next[m.id] = `${m.decimals > 0 ? val.toFixed(m.decimals) : Math.round(val)}${m.suffix}`;
          });
          setDisplayValues(next);
          frameId = window.requestAnimationFrame(step);
        } else {
          const finalValues: Record<string, string> = {};
          metrics.forEach((m) => {
            finalValues[m.id] = `${m.decimals > 0 ? m.target.toFixed(m.decimals) : String(m.target)}${m.suffix}`;
          });
          setDisplayValues(finalValues);
        }
      };

      frameId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [metrics]);

  return { sectionRef, displayValues };
}

export function useScrollReveal() {
  const ref = useRef<HTMLElement | null>(null);
  const [revealState, setRevealState] = useState<'default' | 'pending' | 'visible'>('default');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || prefersReducedMotion()) {
      return;
    }

    setRevealState('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealState('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const revealClass =
    revealState === 'pending'
      ? 'reveal-section is-pending'
      : revealState === 'visible'
        ? 'reveal-section is-visible'
        : 'reveal-section';

  return { ref, revealClass };
}

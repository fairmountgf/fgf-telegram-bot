'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: boolean;
  duration?: number;
  accentColor?: string;
}

export default function CounterStat({
  value,
  prefix = '',
  suffix = '',
  label,
  decimals = false,
  duration = 1800,
  accentColor = '#f59e0b',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayed, setDisplayed] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isInView || startedRef.current) return;
    startedRef.current = true;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(eased * value);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  const formatted = decimals
    ? (displayed / 100).toFixed(2)
    : Math.round(displayed).toLocaleString();

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-4xl sm:text-5xl font-black tabular-nums mb-2 tracking-tight"
        style={{ color: accentColor, letterSpacing: '-0.02em' }}
      >
        {prefix}{formatted}{suffix}
      </div>
      <div className="text-xs text-text-muted uppercase tracking-widest font-medium">
        {label}
      </div>
    </div>
  );
}

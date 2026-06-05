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
  duration = 2000,
  accentColor = '#00d4ff',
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
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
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
        className="text-4xl sm:text-5xl lg:text-6xl font-black mb-2 tabular-nums"
        style={{ color: accentColor }}
      >
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className="text-sm text-text-secondary uppercase tracking-widest font-medium">
        {label}
      </div>
    </div>
  );
}

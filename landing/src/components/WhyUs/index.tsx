'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

const CARDS = [
  {
    id: 'c1',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
        <path d="M9 12l3 3" />
        <path d="M15 9l-3 3" />
      </svg>
    ),
    title: 'Top-Tier Pay',
    body: 'Industry-leading rates averaging $2.85/mi. We match market peaks and pay within 48 hours — no factoring games.',
    accent: '#00ff88',
    delay: '0ms',
  },
  {
    id: 'c2',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Fast Dispatch',
    body: 'From call to confirmed load in under 2 hours. Our dispatchers know your equipment and your lane — no time wasted.',
    accent: '#00d4ff',
    delay: '100ms',
  },
  {
    id: 'c3',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 13a19.79 19.79 0 01-3.07-8.67A2 2 0 012.88 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    title: 'Dedicated Support',
    body: 'A real person answers. 24/7. Your dispatcher learns your preferences and fights for the loads you want.',
    accent: '#ff6b35',
    delay: '200ms',
  },
  {
    id: 'c4',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Straight Deals',
    body: 'No hidden deductions, no surprise fees. The rate you see is the rate you get. We don\'t touch your fuel surcharge.',
    accent: '#00ff88',
    delay: '300ms',
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why-us" className="section-padding bg-bg-primary relative">
      {/* Subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.2), transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-accent-orange/20 mb-4">
            <span className="text-xs font-medium text-accent-orange uppercase tracking-widest">
              Why Drivers Choose FGF
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            No BS.{' '}
            <span className="text-gradient-green">Just Results.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            We built this for drivers, not brokers. Everything here is designed
            to keep you moving and keep your wallet full.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {CARDS.map((card, i) => (
            <div
              key={card.id}
              className={cn(
                'group relative rounded-2xl p-7 glass border border-white/[0.08] cursor-default',
                'transition-all duration-300 hover:-translate-y-1',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{
                transitionDelay: isInView ? card.delay : '0ms',
                transitionProperty: 'opacity, transform',
                transitionDuration: '600ms',
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: `0 0 40px ${card.accent}15`,
                  border: `1px solid ${card.accent}22`,
                  borderRadius: 'inherit',
                }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{
                  backgroundColor: card.accent + '15',
                  color: card.accent,
                  border: `1px solid ${card.accent}25`,
                }}
              >
                {card.icon}
              </div>

              {/* Text */}
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-text-secondary leading-relaxed">{card.body}</p>

              {/* Card number */}
              <div
                className="absolute top-6 right-6 text-6xl font-black opacity-[0.04] select-none"
                style={{ color: card.accent }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

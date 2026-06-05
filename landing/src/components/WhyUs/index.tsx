'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

const CARDS = [
  {
    id: 'c1',
    num: '01',
    title: 'Top-Tier Pay',
    body: 'Industry-leading rates averaging $2.85/mi. We match market peaks and pay within 48 hours — no factoring games, no deductions you didn\'t agree to.',
    accent: '#f59e0b',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'c2',
    num: '02',
    title: 'Fast Dispatch',
    body: 'From call to confirmed load in under 2 hours. Our dispatchers know your equipment and your preferred lanes — no wasted calls, no dead miles.',
    accent: '#f97316',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'c3',
    num: '03',
    title: 'Dedicated Support',
    body: 'A real dispatcher answers 24/7. We learn your preferences, fight for your rates, and handle shipper communication so you stay on the road.',
    accent: '#f59e0b',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 13a19.79 19.79 0 01-3.07-8.67A2 2 0 012.88 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'c4',
    num: '04',
    title: 'Straight Deals',
    body: 'The rate we quote is the rate you get. No hidden fees, no fuel-surcharge games, no surprise deductions at settlement. Everything in writing before you roll.',
    accent: '#f97316',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why-us" className="section-pad bg-bg-card relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-0.5 bg-accent-amber" />
            <span className="text-xs font-bold text-accent-amber uppercase tracking-[0.16em]">
              Why Drivers Choose FGF
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase mb-4"
            style={{ letterSpacing: '-0.02em' }}
          >
            No BS.{' '}
            <span className="text-gradient-amber">Just Results.</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            We built this for drivers, not brokers. Every policy is designed to
            keep your truck rolling and your paycheck intact.
          </p>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CARDS.map((card, i) => (
            <div
              key={card.id}
              className={cn(
                'group relative rounded-xl p-7 cursor-default transition-all duration-300',
                'hover:-translate-y-0.5',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{
                background: '#0f141c',
                border: '1px solid rgba(255,255,255,0.07)',
                borderLeft: `3px solid ${card.accent}`,
                boxShadow: '0 2px 16px rgba(0,0,0,0.4)',
                transitionDelay: isInView ? `${i * 80}ms` : '0ms',
                transitionProperty: 'opacity, transform',
                transitionDuration: '500ms',
              }}
            >
              {/* Number watermark */}
              <div
                className="absolute top-5 right-6 text-5xl font-black opacity-[0.06] select-none"
                style={{ color: card.accent }}
              >
                {card.num}
              </div>

              {/* Icon */}
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center mb-5"
                style={{
                  background: `${card.accent}14`,
                  color: card.accent,
                  border: `1px solid ${card.accent}20`,
                }}
              >
                {card.icon}
              </div>

              <h3 className="text-lg font-black text-white uppercase mb-2.5 tracking-wide">
                {card.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

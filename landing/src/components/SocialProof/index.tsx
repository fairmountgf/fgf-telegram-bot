'use client';

import CounterStat from './CounterStat';
import { TESTIMONIALS } from '@/data/mockStats';

const STATS = [
  { value: 285, prefix: '$', suffix: '/mi', label: 'Avg Rate Per Mile', decimals: true, color: '#f59e0b' },
  { value: 7500, prefix: '$', suffix: '+', label: 'Weekly Gross Potential', decimals: false, color: '#f97316' },
  { value: 340, prefix: '', suffix: '+', label: 'Active Drivers', decimals: false, color: '#f59e0b' },
  { value: 98, prefix: '', suffix: '%', label: 'On-Time Delivery', decimals: false, color: '#f97316' },
];

export default function SocialProof() {
  return (
    <section id="stats" className="section-pad bg-bg-card relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-0.5 bg-accent-orange" />
            <span className="text-xs font-bold text-accent-orange uppercase tracking-[0.16em]">
              Real Numbers
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase mb-4"
            style={{ letterSpacing: '-0.02em' }}
          >
            The Proof Is in the{' '}
            <span className="text-gradient-amber">Paycheck</span>
          </h2>
          <p className="text-text-secondary text-base">
            Averages from active drivers in our network. Not projections.
          </p>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-12"
          style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', overflow: 'hidden' }}
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="py-10 px-6 text-center"
              style={{ background: '#0f141c' }}
            >
              <CounterStat
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
                accentColor={stat.color}
              />
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="rounded-xl p-6 flex flex-col gap-4"
              style={{
                background: '#0f141c',
                border: '1px solid rgba(255,255,255,0.07)',
                borderTop: '2px solid rgba(245,158,11,0.3)',
              }}
            >
              {/* Quote */}
              <p className="text-text-secondary text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div
                className="flex items-center gap-3 pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: 'rgba(245,158,11,0.1)',
                    border: '1px solid rgba(245,158,11,0.2)',
                  }}
                >
                  <span className="text-xs font-black text-accent-amber">{t.initials}</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{t.name}</div>
                  <div className="text-xs text-text-muted">
                    {t.location} · {t.equipment}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

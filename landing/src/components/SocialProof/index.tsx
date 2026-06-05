'use client';

import CounterStat from './CounterStat';
import { TESTIMONIALS } from '@/data/mockStats';

const STATS = [
  {
    value: 285,
    prefix: '$',
    suffix: '/mi',
    label: 'Avg Rate Per Mile',
    decimals: true,
    color: '#00ff88',
  },
  {
    value: 7500,
    prefix: '$',
    suffix: '+',
    label: 'Weekly Gross Potential',
    decimals: false,
    color: '#00d4ff',
  },
  {
    value: 340,
    prefix: '',
    suffix: '+',
    label: 'Active Drivers',
    decimals: false,
    color: '#ff6b35',
  },
  {
    value: 98,
    prefix: '',
    suffix: '%',
    label: 'On-Time Delivery',
    decimals: false,
    color: '#00ff88',
  },
];

export default function SocialProof() {
  return (
    <section id="stats" className="section-padding bg-bg-primary relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,107,53,0.2), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-accent-orange/20 mb-4">
            <span className="text-xs font-medium text-accent-orange uppercase tracking-widest">
              Real Numbers
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            The Proof Is in the{' '}
            <span className="text-gradient-hero">Paycheck</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            These aren't projections. They're averages from active drivers in
            our network right now.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass border border-white/[0.08] rounded-2xl p-6 sm:p-8"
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="glass border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4 hover:border-accent-blue/20 transition-colors duration-300"
            >
              {/* Quote marks */}
              <div className="text-4xl font-black text-accent-blue/30 leading-none select-none">
                &ldquo;
              </div>
              <p className="text-text-secondary leading-relaxed flex-1 -mt-2">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue/30 to-accent-green/30 flex items-center justify-center border border-white/10">
                  <span className="text-xs font-bold text-white">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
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

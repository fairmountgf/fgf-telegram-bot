'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

const MILESTONES = [
  { year: '2018', label: 'Founded in Texas' },
  { year: '2020', label: 'Expanded nationwide' },
  { year: '2023', label: '300+ active drivers' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding bg-bg-elevated relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.2), transparent)',
        }}
      />

      <div
        ref={ref}
        className={cn(
          'max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center',
          'transition-all duration-700',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        )}
      >
        {/* Left — text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-accent-blue/20 mb-6">
            <span className="text-xs font-medium text-accent-blue uppercase tracking-widest">
              About FGF Hot Shot
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Built by People{' '}
            <span className="text-gradient-hero">From the Industry</span>
          </h2>

          <div className="space-y-5 text-text-secondary text-lg leading-relaxed">
            <p>
              FGF Hot Shot started in the Permian Basin with one goal: give
              independent hot shot drivers access to the same load quality and
              rate transparency that large carriers take for granted. We run
              exclusively on the hot shot segment — no dry van, no LTL, no
              distracted brokers.
            </p>
            <p>
              Our dispatch team is built around efficiency. We pre-qualify
              every load, verify rates before we call you, and handle all the
              shipper coordination so you spend your time behind the wheel — not
              on hold.
            </p>
            <p>
              Today we move freight across all 48 states with a network of
              owner-operators who trust us to find them quality miles, every
              week, without the headaches.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-green" />
              Hot Shot Specialist
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
              48-State Coverage
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-orange" />
              Owner-Op Focused
            </div>
          </div>
        </div>

        {/* Right — visual */}
        <div className="space-y-4">
          {/* Milestones */}
          <div className="glass border border-white/[0.08] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-widest mb-5">
              Company Timeline
            </h3>
            <div className="space-y-4">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="flex items-center gap-4">
                  <div
                    className="w-14 text-xs font-black"
                    style={{ color: ['#00d4ff', '#00ff88', '#ff6b35'][i] }}
                  >
                    {m.year}
                  </div>
                  <div className="flex-1 h-px bg-white/[0.06]" />
                  <div className="text-sm text-text-secondary">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Specialization', desc: '100% Hot Shot focus' },
              { label: 'Speed', desc: 'Sub-2hr dispatch avg' },
              { label: 'Transparency', desc: 'No hidden fees' },
              { label: 'Support', desc: '24/7 live dispatchers' },
            ].map((v) => (
              <div
                key={v.label}
                className="glass border border-white/[0.06] rounded-xl p-4"
              >
                <div className="text-sm font-bold text-white mb-1">{v.label}</div>
                <div className="text-xs text-text-muted">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

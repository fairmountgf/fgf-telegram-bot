'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-pad bg-bg-primary relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div
        ref={ref}
        className={cn(
          'max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start',
          'transition-all duration-700',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}
      >
        {/* Left */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-0.5 bg-accent-amber" />
            <span className="text-xs font-bold text-accent-amber uppercase tracking-[0.16em]">
              About FGF Hot Shot
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase mb-7 leading-[1.05]"
            style={{ letterSpacing: '-0.02em' }}
          >
            Built by People{' '}
            <span className="text-gradient-amber">From the Industry</span>
          </h2>

          <div className="space-y-5 text-text-secondary text-base leading-relaxed">
            <p>
              FGF Hot Shot was founded in the Permian Basin with one purpose: give
              independent hot shot drivers access to the load quality and rate
              transparency that large carriers take for granted. We operate
              exclusively in the hot shot segment — no dry van, no LTL, no
              distracted dispatch trying to do everything at once.
            </p>
            <p>
              Our team pre-qualifies every load before calling you. We verify
              the rate, confirm pickup details, and handle all shipper
              coordination. Your job is to drive — not sit on hold with a
              broker who doesn&apos;t know your equipment.
            </p>
            <p>
              Today we move freight across all 48 states with a network of
              owner-operators who keep coming back because we keep our word and
              keep them loaded.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {[
              '100% Hot Shot Focus',
              '48-State Coverage',
              'Owner-Op Focused',
              'Since 2018',
            ].map((tag) => (
              <div key={tag} className="flex items-center gap-2 text-sm text-text-secondary">
                <div className="w-1 h-1 rounded-full bg-accent-amber" />
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="space-y-3">
          {/* Milestones */}
          <div
            className="rounded-xl p-6"
            style={{
              background: '#0f141c',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-5">
              Company History
            </h3>
            <div className="space-y-4">
              {[
                { year: '2018', event: 'Founded in Midland, TX — Permian Basin', color: '#f59e0b' },
                { year: '2020', event: 'Expanded to nationwide 48-state coverage', color: '#f97316' },
                { year: '2022', event: 'Reached 200+ active owner-operators', color: '#f59e0b' },
                { year: '2024', event: '340+ drivers, $2.85/mi network average', color: '#f97316' },
              ].map((m, i) => (
                <div key={m.year} className="flex items-start gap-4">
                  <div className="text-sm font-black w-10 pt-0.5 shrink-0" style={{ color: m.color }}>
                    {m.year}
                  </div>
                  <div className="flex-1 h-px mt-3 shrink-0 w-4" style={{ background: 'rgba(255,255,255,0.07)' }} />
                  <div className="text-sm text-text-secondary leading-snug flex-1">{m.event}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Specialization', desc: '100% Hot Shot' },
              { label: 'Speed', desc: 'Sub-2hr dispatch' },
              { label: 'Payment', desc: 'Net-48 guaranteed' },
              { label: 'Support', desc: '24/7 live dispatch' },
            ].map((v) => (
              <div
                key={v.label}
                className="rounded-xl p-4"
                style={{
                  background: '#0f141c',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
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

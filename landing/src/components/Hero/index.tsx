'use client';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: '#0c0e10' }}
    >
      {/* Industrial grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245,158,11,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,158,11,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Amber spotlight — top right */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(249,115,22,0.07) 0%, transparent 65%)',
        }}
      />

      {/* Road horizon line — bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[280px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2.5 mb-8">
            <div className="dot-live" />
            <span className="text-xs font-bold text-text-secondary uppercase tracking-[0.18em]">
              Live Dispatch Network · All 48 States
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-black leading-[0.95] tracking-tight mb-8">
            <span
              className="block text-5xl sm:text-7xl lg:text-8xl text-white uppercase"
              style={{ letterSpacing: '-0.02em' }}
            >
              Run Hot Shots.
            </span>
            <span
              className="block text-5xl sm:text-7xl lg:text-8xl uppercase text-gradient-amber"
              style={{ letterSpacing: '-0.02em' }}
            >
              Earn More.
            </span>
            <span
              className="block text-5xl sm:text-7xl lg:text-8xl text-white uppercase"
              style={{ letterSpacing: '-0.02em' }}
            >
              Stay Moving.
            </span>
          </h1>

          {/* Divider */}
          <div className="w-16 h-0.5 bg-accent-orange mb-7" />

          {/* Sub */}
          <p className="text-lg sm:text-xl text-text-secondary max-w-xl leading-relaxed mb-10">
            The highest-paying Hot Shot dispatch network in the country.
            Consistent loads, transparent rates, no broker games.
            Built for owner-operators who are serious about their miles.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a href="#apply" className="btn-primary text-base">
              Apply as Driver
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 flex-shrink-0">
                <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#live-map" className="btn-outline text-base">
              View Live Loads
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div
        className="relative z-10 border-t"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/[0.06]"
            style={{}}>
            {[
              { value: '$2.85+', sub: 'per mile avg', color: '#f59e0b' },
              { value: '340+', sub: 'active drivers', color: '#f97316' },
              { value: '< 2 hrs', sub: 'avg dispatch time', color: '#f59e0b' },
            ].map((s, i) => (
              <div
                key={i}
                className="py-5 px-4 sm:px-8 flex items-center gap-4"
                style={{ borderColor: 'rgba(255,255,255,0.06)' }}
              >
                <div>
                  <div className="text-xl sm:text-2xl font-black" style={{ color: s.color }}>
                    {s.value}
                  </div>
                  <div className="text-xs text-text-muted uppercase tracking-widest mt-0.5">
                    {s.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0c0e10, transparent)' }}
      />
    </section>
  );
}

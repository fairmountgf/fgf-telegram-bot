'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { MOCK_ROUTES } from '@/data/mockRoutes';
import type { RouteData } from '@/types/map';

const LeafletMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-bg-card">
      <div className="text-text-muted text-sm">Loading dispatch map…</div>
    </div>
  ),
});

const EQUIPMENT_ABBR: Record<string, string> = {
  'Gooseneck Trailer': 'GN',
  'Flatbed Trailer': 'FB',
  'Hotshot Trailer': 'HT',
  'Pickup Truck': 'PU',
};

export default function LiveMap() {
  const [activeRoute, setActiveRoute] = useState<RouteData | null>(null);
  const [tick, setTick] = useState(0);

  // Pulse the "new load" indicator every few seconds
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="live-map" className="section-pad bg-bg-primary relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="dot-live" />
              <span className="text-xs font-bold text-accent-red uppercase tracking-[0.16em]">
                Live Freight Network
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase"
              style={{ letterSpacing: '-0.02em' }}>
              Loads Moving{' '}
              <span className="text-gradient-amber">Right Now</span>
            </h2>
            <p className="mt-3 text-text-secondary text-base max-w-lg">
              Real-time hot shot routes across every major corridor. Hover a route on
              the map or a load in the board for details.
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right">
              <div className="text-2xl font-black text-accent-amber">{MOCK_ROUTES.length}</div>
              <div className="text-xs text-text-muted uppercase tracking-wider">Active Loads</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-accent-orange">
                ${(MOCK_ROUTES.reduce((s, r) => s + r.ratePerMile, 0) / MOCK_ROUTES.length).toFixed(2)}
              </div>
              <div className="text-xs text-text-muted uppercase tracking-wider">Avg $/mi</div>
            </div>
          </div>
        </div>

        {/* Main dispatch board */}
        <div
          className="panel overflow-hidden"
          style={{ borderRadius: '12px' }}
        >
          <div className="flex flex-col lg:flex-row">
            {/* Map — 70% */}
            <div className="flex-1 relative" style={{ minHeight: '480px' }}>
              <LeafletMap
                routes={MOCK_ROUTES}
                activeId={activeRoute?.id ?? null}
                onRouteHover={setActiveRoute}
              />
              {/* Attribution */}
              <div className="absolute bottom-2 right-2 z-10 text-[10px] text-text-muted opacity-40">
                © CartoDB © OpenStreetMap
              </div>
            </div>

            {/* Load board — 30% */}
            <div
              className="w-full lg:w-72 flex flex-col shrink-0"
              style={{
                borderLeft: '1px solid rgba(255,255,255,0.06)',
                background: '#0e1118',
              }}
            >
              {/* Board header */}
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="dot-live" />
                  <span className="text-xs font-bold text-text-secondary uppercase tracking-widest">
                    Load Board
                  </span>
                </div>
                <span className="text-xs text-accent-amber font-mono">
                  {MOCK_ROUTES.length} open
                </span>
              </div>

              {/* Load rows */}
              <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
                {MOCK_ROUTES.map((route, i) => {
                  const isActive = activeRoute?.id === route.id;
                  return (
                    <div
                      key={route.id}
                      onMouseEnter={() => setActiveRoute(route)}
                      onMouseLeave={() => setActiveRoute(null)}
                      className="px-4 py-3 cursor-pointer transition-colors duration-150"
                      style={{
                        background: isActive ? 'rgba(249,115,22,0.06)' : 'transparent',
                        borderLeft: isActive ? '2px solid #f97316' : '2px solid transparent',
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                      }}
                    >
                      {/* Route */}
                      <div className="flex items-center justify-between mb-1">
                        <div className="text-sm font-bold text-white">
                          {route.origin.state}
                          <span className="text-text-muted mx-1.5 font-normal">→</span>
                          {route.destination.state}
                        </div>
                        <span className="text-xs font-bold text-accent-amber">
                          ${route.ratePerMile.toFixed(2)}/mi
                        </span>
                      </div>

                      {/* Details */}
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-text-muted">
                          {route.origin.city} → {route.destination.city}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                            style={{
                              background: 'rgba(245,158,11,0.1)',
                              color: '#f59e0b',
                              border: '1px solid rgba(245,158,11,0.2)',
                            }}
                          >
                            {EQUIPMENT_ABBR[route.equipment] ?? 'EQ'}
                          </span>
                          <span className="text-[10px] text-text-muted">
                            {route.miles.toLocaleString()} mi
                          </span>
                        </div>
                      </div>

                      {/* Hover detail */}
                      {isActive && (
                        <div className="mt-2 pt-2 text-xs text-text-secondary" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                          {route.weight} · {route.equipment}
                          <span className="ml-2 text-accent-green font-bold">
                            ${(route.ratePerMile * route.miles).toLocaleString(undefined, { maximumFractionDigits: 0 })} total
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Board footer */}
              <div
                className="px-4 py-3 text-xs text-text-muted text-center"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                Updated · Just now
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { TooltipState } from '@/types/map';
import { MOCK_ROUTES } from '@/data/mockRoutes';

const MapCanvas = dynamic(() => import('./MapCanvas'), { ssr: false });
const RouteTooltip = dynamic(() => import('./RouteTooltip'), { ssr: false });

const EQUIPMENT_COLORS: Record<string, string> = {
  'Gooseneck Trailer': '#00d4ff',
  'Flatbed Trailer': '#00ff88',
  'Hotshot Trailer': '#ff6b35',
  'Pickup Truck': '#a78bfa',
};

export default function LiveMap() {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    route: null,
  });

  return (
    <section id="live-map" className="section-padding bg-bg-primary relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-accent-green/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-xs font-medium text-accent-green uppercase tracking-widest">
              Live Freight Network
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Loads Moving{' '}
            <span className="text-gradient-blue">Right Now</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Real-time hot shot freight across every major corridor. Hover a
            route to see details.
          </p>
        </div>

        {/* Map card */}
        <div className="relative rounded-2xl overflow-hidden glass border border-white/[0.08] shadow-glass">
          {/* Map */}
          <div className="relative">
            <MapCanvas routes={MOCK_ROUTES} onTooltipChange={setTooltip} />
          </div>

          {/* Tooltip — fixed position overlay */}
          {tooltip.visible && tooltip.route && (
            <div
              className="fixed pointer-events-none z-50"
              style={{ left: tooltip.x + 12, top: tooltip.y - 10 }}
            >
              <div className="glass border border-accent-blue/30 rounded-xl p-4 min-w-[220px] shadow-[0_0_24px_rgba(0,212,255,0.2)]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-sm font-bold text-white">
                    {tooltip.route.origin.city}, {tooltip.route.origin.state}
                  </div>
                  <div className="text-accent-blue text-xs font-bold">→</div>
                  <div className="text-sm font-bold text-white">
                    {tooltip.route.destination.city},{' '}
                    {tooltip.route.destination.state}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-white/[0.04] rounded-lg p-2">
                    <div className="text-lg font-black text-accent-green">
                      ${tooltip.route.ratePerMile.toFixed(2)}/mi
                    </div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wide">
                      Rate
                    </div>
                  </div>
                  <div className="bg-white/[0.04] rounded-lg p-2">
                    <div className="text-lg font-black text-white">
                      {tooltip.route.miles.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wide">
                      Miles
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded-md text-[11px] font-medium border"
                    style={{
                      color: EQUIPMENT_COLORS[tooltip.route.equipment] ?? '#00d4ff',
                      borderColor: (EQUIPMENT_COLORS[tooltip.route.equipment] ?? '#00d4ff') + '33',
                      backgroundColor: (EQUIPMENT_COLORS[tooltip.route.equipment] ?? '#00d4ff') + '11',
                    }}
                  >
                    {tooltip.route.equipment}
                  </span>
                  <span className="text-[11px] text-text-muted">
                    {tooltip.route.weight}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Overlay gradient bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none bg-gradient-to-t from-bg-card/40 to-transparent" />
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {Object.entries(EQUIPMENT_COLORS).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs text-text-secondary">{type}</span>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { label: 'Active Routes', value: MOCK_ROUTES.length, suffix: '' },
            {
              label: 'Avg Rate',
              value: (
                MOCK_ROUTES.reduce((s, r) => s + r.ratePerMile, 0) /
                MOCK_ROUTES.length
              ).toFixed(2),
              prefix: '$',
              suffix: '/mi',
            },
            {
              label: 'Total Miles',
              value: MOCK_ROUTES.reduce((s, r) => s + r.miles, 0).toLocaleString(),
              suffix: ' mi',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl glass border border-white/[0.06]"
            >
              <div className="text-2xl font-black text-white">
                {(stat as { prefix?: string }).prefix ?? ''}
                {stat.value}
                {stat.suffix}
              </div>
              <div className="text-xs text-text-muted uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

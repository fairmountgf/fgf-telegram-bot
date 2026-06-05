'use client';

import type { TooltipState } from '@/types/map';
import { formatRate } from '@/lib/utils';

interface Props {
  tooltip: TooltipState;
}

export default function RouteTooltip({ tooltip }: Props) {
  if (!tooltip.visible || !tooltip.route) return null;

  const { route, x, y } = tooltip;

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: x + 12,
        top: y - 10,
        transform: x > window.innerWidth * 0.7 ? 'translateX(-105%)' : undefined,
      }}
    >
      <div className="glass border border-accent-blue/30 rounded-xl p-4 min-w-[220px] shadow-glow-blue/20">
        {/* Route */}
        <div className="flex items-center gap-2 mb-3">
          <div className="text-sm font-bold text-white">
            {route.origin.city}, {route.origin.state}
          </div>
          <div className="text-accent-blue text-xs">→</div>
          <div className="text-sm font-bold text-white">
            {route.destination.city}, {route.destination.state}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/[0.04] rounded-lg p-2">
            <div className="text-lg font-black text-accent-green">
              {formatRate(route.ratePerMile)}
            </div>
            <div className="text-[10px] text-text-muted uppercase tracking-wide">Rate</div>
          </div>
          <div className="bg-white/[0.04] rounded-lg p-2">
            <div className="text-lg font-black text-white">{route.miles.toLocaleString()}</div>
            <div className="text-[10px] text-text-muted uppercase tracking-wide">Miles</div>
          </div>
        </div>

        {/* Equipment + weight */}
        <div className="mt-3 flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[11px] font-medium">
            {route.equipment}
          </span>
          <span className="text-[11px] text-text-muted">{route.weight}</span>
        </div>
      </div>
    </div>
  );
}

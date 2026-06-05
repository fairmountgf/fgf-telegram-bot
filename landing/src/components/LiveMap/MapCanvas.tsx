'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import type { RouteData, TooltipState } from '@/types/map';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// AlbersUSA projection constants for 960x500 viewBox
const PROJ_SCALE = 1300;
const PROJ_TRANSLATE_X = 487.5;
const PROJ_TRANSLATE_Y = 310;

interface Props {
  routes: RouteData[];
  onTooltipChange: (state: TooltipState) => void;
}

interface AnimatedRoute extends RouteData {
  svgFrom: [number, number] | null;
  svgTo: [number, number] | null;
  progress: number;
  speed: number;
}

export default function MapCanvas({ routes, onTooltipChange }: Props) {
  const [animRoutes, setAnimRoutes] = useState<AnimatedRoute[]>([]);
  const [projReady, setProjReady] = useState(false);
  const projRef = useRef<((coords: [number, number]) => [number, number] | null) | null>(null);
  const animRef = useRef<number>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 960, h: 500 });

  // Observe container size
  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setContainerSize({
          w: entry.contentRect.width,
          h: entry.contentRect.height,
        });
      }
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // Build projection using d3-geo dynamically
  useEffect(() => {
    const buildProjection = async () => {
      try {
        const d3geo = await import('d3-geo');
        const proj = d3geo
          .geoAlbersUsa()
          .scale(PROJ_SCALE)
          .translate([PROJ_TRANSLATE_X, PROJ_TRANSLATE_Y]);

        projRef.current = (coords: [number, number]) => {
          const result = proj(coords);
          return result as [number, number] | null;
        };
        setProjReady(true);
      } catch {
        // fallback — no projection
      }
    };
    buildProjection();
  }, []);

  // Convert routes to SVG coordinates when projection is ready
  useEffect(() => {
    if (!projReady || !projRef.current) return;
    const proj = projRef.current;

    const converted = routes.map((r, i) => ({
      ...r,
      svgFrom: proj(r.origin.coords),
      svgTo: proj(r.destination.coords),
      progress: (i / routes.length),
      speed: 0.0018 + Math.random() * 0.001,
    }));
    setAnimRoutes(converted);
  }, [projReady, routes]);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || animRoutes.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Scale factor from 960x500 (projection space) to canvas pixels
    const scaleX = containerSize.w / 960;
    const scaleY = containerSize.h / 500;

    const currentRoutes = animRoutes.map((r) => ({ ...r }));

    const animate = () => {
      canvas.width = containerSize.w;
      canvas.height = containerSize.h;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      currentRoutes.forEach((route) => {
        if (!route.svgFrom || !route.svgTo) return;

        route.progress += route.speed;
        if (route.progress > 1.2) route.progress = -0.1;

        const fx = route.svgFrom[0] * scaleX;
        const fy = route.svgFrom[1] * scaleY;
        const tx = route.svgTo[0] * scaleX;
        const ty = route.svgTo[1] * scaleY;

        // Full faded line
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = route.color + '22';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated glow segment
        const segLen = 0.25;
        const p0 = Math.max(0, route.progress - segLen);
        const p1 = Math.min(1, route.progress);

        if (p1 > 0) {
          const sx = fx + (tx - fx) * p0;
          const sy = fy + (ty - fy) * p0;
          const ex = fx + (tx - fx) * p1;
          const ey = fy + (ty - fy) * p1;

          const grad = ctx.createLinearGradient(sx, sy, ex, ey);
          grad.addColorStop(0, route.color + '00');
          grad.addColorStop(1, route.color + 'ee');

          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.stroke();

          // Moving dot at the leading edge
          if (route.progress >= 0 && route.progress <= 1) {
            ctx.beginPath();
            ctx.arc(ex, ey, 4, 0, Math.PI * 2);
            ctx.fillStyle = route.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = route.color;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        // Origin & destination markers
        [
          { pt: route.svgFrom, color: route.color },
          { pt: route.svgTo, color: route.color },
        ].forEach(({ pt, color }) => {
          if (!pt) return;
          const px = pt[0] * scaleX;
          const py = pt[1] * scaleY;
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fillStyle = color + '40';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        });
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [animRoutes, containerSize]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container || !projRef.current) return;

    const rect = container.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const scaleX = containerSize.w / 960;
    const scaleY = containerSize.h / 500;

    // Check if cursor is near any route line
    let closest: RouteData | null = null;
    let minDist = 20;

    animRoutes.forEach((route) => {
      if (!route.svgFrom || !route.svgTo) return;

      const fx = route.svgFrom[0] * scaleX;
      const fy = route.svgFrom[1] * scaleY;
      const tx = route.svgTo[0] * scaleX;
      const ty = route.svgTo[1] * scaleY;

      // Point-to-line distance
      const dx = tx - fx;
      const dy = ty - fy;
      const len2 = dx * dx + dy * dy;
      const t = Math.max(0, Math.min(1, ((mx - fx) * dx + (my - fy) * dy) / len2));
      const cx = fx + t * dx;
      const cy = fy + t * dy;
      const dist = Math.hypot(mx - cx, my - cy);

      if (dist < minDist) {
        minDist = dist;
        closest = route;
      }
    });

    if (closest) {
      onTooltipChange({ visible: true, x: e.clientX, y: e.clientY, route: closest });
    } else {
      onTooltipChange({ visible: false, x: 0, y: 0, route: null });
    }
  };

  const handleMouseLeave = () => {
    onTooltipChange({ visible: false, x: 0, y: 0, route: null });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ aspectRatio: '960 / 500' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* SVG base map */}
      <div className="absolute inset-0">
        <ComposableMap
          projection="geoAlbersUsa"
          projectionConfig={{ scale: PROJ_SCALE, center: [0, 0] }}
          width={960}
          height={500}
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup zoom={1} center={[0, 0]} disableZooming disablePanning>
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#1a1a2e"
                    stroke="#2a2a4e"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: '#1e1e38', outline: 'none' },
                      pressed: { outline: 'none' },
                    }}
                  />
                ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Canvas overlay for animated routes */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}

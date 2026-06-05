'use client';

import { useEffect, useRef } from 'react';
import type { RouteData } from '@/types/map';

interface Props {
  routes: RouteData[];
  activeId: string | null;
  onRouteHover: (route: RouteData | null) => void;
}

export default function LeafletMap({ routes, activeId, onRouteHover }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const polylineRefs = useRef<Record<string, unknown>>({});
  const intervalsRef = useRef<ReturnType<typeof setInterval>[]>([]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let destroyed = false;

    const init = async () => {
      const L = (await import('leaflet')).default;

      if (destroyed || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        center: [38.5, -97],
        zoom: 4,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        dragging: false,
      });

      mapRef.current = map;

      // CartoDB Dark Matter tiles — real dark map
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        { subdomains: 'abcd', maxZoom: 8, minZoom: 3 }
      ).addTo(map);

      routes.forEach((route) => {
        const from: [number, number] = [route.origin.coords[1], route.origin.coords[0]];
        const to: [number, number] = [route.destination.coords[1], route.destination.coords[0]];

        // Route polyline
        const line = L.polyline([from, to], {
          color: '#f97316',
          weight: 2,
          opacity: 0.5,
          dashArray: '10 6',
        }).addTo(map);

        polylineRefs.current[route.id] = line;

        // Origin dot
        L.circleMarker(from, {
          radius: 4,
          color: '#f59e0b',
          fillColor: '#f59e0b',
          fillOpacity: 1,
          weight: 0,
        })
          .addTo(map)
          .bindTooltip(`${route.origin.city}, ${route.origin.state}`, {
            permanent: false,
            direction: 'top',
            offset: [0, -6],
          });

        // Destination dot
        L.circleMarker(to, {
          radius: 4,
          color: '#f97316',
          fillColor: '#f97316',
          fillOpacity: 1,
          weight: 0,
        })
          .addTo(map)
          .bindTooltip(`${route.destination.city}, ${route.destination.state}`, {
            permanent: false,
            direction: 'top',
            offset: [0, -6],
          });

        // Animated moving truck dot
        let progress = Math.random();
        const movingDot = L.circleMarker(from, {
          radius: 6,
          color: 'rgba(249,115,22,0.4)',
          fillColor: '#f97316',
          fillOpacity: 1,
          weight: 3,
        }).addTo(map);

        const interval = setInterval(() => {
          if (!mapRef.current) return;
          progress = (progress + 0.0015) % 1;
          const lat = from[0] + (to[0] - from[0]) * progress;
          const lng = from[1] + (to[1] - from[1]) * progress;
          movingDot.setLatLng([lat, lng]);
        }, 50);

        intervalsRef.current.push(interval);

        // Hover
        line.on('mouseover', () => onRouteHover(route));
        line.on('mouseout', () => onRouteHover(null));
      });
    };

    init();

    return () => {
      destroyed = true;
      intervalsRef.current.forEach(clearInterval);
      intervalsRef.current = [];
      if (mapRef.current) {
        (mapRef.current as { remove: () => void }).remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Highlight active route
  useEffect(() => {
    const L_module = import('leaflet');
    L_module.then((L) => {
      Object.entries(polylineRefs.current).forEach(([id, line]) => {
        const pl = line as { setStyle: (s: object) => void };
        if (id === activeId) {
          pl.setStyle({ color: '#f59e0b', weight: 3, opacity: 1 });
        } else {
          pl.setStyle({ color: '#f97316', weight: 2, opacity: 0.5, dashArray: '10 6' });
        }
      });
    });
  }, [activeId]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{ minHeight: '480px', borderRadius: 'inherit' }}
    />
  );
}

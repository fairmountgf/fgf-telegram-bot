'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const colors = ['#00d4ff', '#00ff88', '#ff6b35'];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Init particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Animated route lines
    const routes = [
      { x1: 0.15, y1: 0.7, x2: 0.5, y2: 0.35, progress: 0, speed: 0.003, color: '#00d4ff' },
      { x1: 0.6, y1: 0.8, x2: 0.85, y2: 0.25, progress: 0.3, speed: 0.002, color: '#00ff88' },
      { x1: 0.1, y1: 0.3, x2: 0.75, y2: 0.6, progress: 0.6, speed: 0.0025, color: '#00d4ff' },
      { x1: 0.45, y1: 0.9, x2: 0.9, y2: 0.4, progress: 0.15, speed: 0.0035, color: '#ff6b35' },
      { x1: 0.25, y1: 0.5, x2: 0.65, y2: 0.15, progress: 0.8, speed: 0.002, color: '#00ff88' },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw route lines
      routes.forEach((route) => {
        route.progress += route.speed;
        if (route.progress > 1) route.progress = 0;

        const x1 = route.x1 * canvas.width;
        const y1 = route.y1 * canvas.height;
        const x2 = route.x2 * canvas.width;
        const y2 = route.y2 * canvas.height;

        // Faded full line
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = route.color + '1a';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Animated bright segment
        const segLen = 0.2;
        const startP = Math.max(0, route.progress - segLen);
        const endP = route.progress;
        const sx = x1 + (x2 - x1) * startP;
        const sy = y1 + (y2 - y1) * startP;
        const ex = x1 + (x2 - x1) * endP;
        const ey = y1 + (y2 - y1) * endP;

        const grad = ctx.createLinearGradient(sx, sy, ex, ey);
        grad.addColorStop(0, route.color + '00');
        grad.addColorStop(1, route.color + 'cc');
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Moving dot at tip
        ctx.beginPath();
        ctx.arc(ex, ey, 3, 0, Math.PI * 2);
        ctx.fillStyle = route.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = route.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary"
    >
      {/* Animated background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60"
        style={{ zIndex: 0 }}
      />

      {/* Grid dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          zIndex: 1,
        }}
      />

      {/* Gradient glow behind text */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, #00d4ff 0%, #00ff88 50%, transparent 100%)',
          zIndex: 1,
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #0a0a0f, transparent)',
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-accent-blue/20 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse-glow" />
          <span className="text-xs font-medium text-text-secondary uppercase tracking-widest">
            Live Dispatch Network · Nationwide
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6">
          <span className="text-white block">Run Hot Shots.</span>
          <span className="block">
            <span className="text-gradient-hero">Earn More.</span>
          </span>
          <span className="text-white block">Stay Moving.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          The fastest-paying Hot Shot network in the country. Consistent loads,
          real rates, and no broker BS. Built by drivers, for drivers.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#apply"
            className="group relative px-8 py-4 rounded-xl font-bold text-base bg-gradient-to-r from-accent-blue to-accent-green text-bg-primary hover:opacity-90 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-glow-blue min-w-[200px] text-center"
          >
            Apply as Driver
            <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
          </a>
          <a
            href="#live-map"
            className="px-8 py-4 rounded-xl font-bold text-base border border-white/15 text-white hover:bg-white/[0.06] hover:border-accent-blue/40 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] min-w-[200px] text-center"
          >
            View Live Loads
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-10">
          {[
            { value: '$2.85+', label: 'per mile avg' },
            { value: '340+', label: 'active drivers' },
            { value: '2 hrs', label: 'avg dispatch time' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black text-accent-blue">{stat.value}</div>
              <div className="text-xs text-text-muted uppercase tracking-wider mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}

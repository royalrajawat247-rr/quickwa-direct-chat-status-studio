import React, { useEffect, useRef } from 'react';

export type BackgroundTheme =
  | 'chatring'
  | 'galaxy'
  | 'leaves'
  | 'cube'
  | 'cybergrid'
  | 'stardust'
  | 'aurora'
  | 'hologram'
  | 'obsidian';

export const THEME_ORDER: BackgroundTheme[] = [
  'chatring',
  'galaxy',
  'leaves',
  'cube',
  'cybergrid',
  'stardust',
  'aurora',
  'hologram',
  'obsidian',
];

interface LiveBackground3DProps {
  theme: BackgroundTheme;
}

const ThemeCanvas: React.FC<{ theme: BackgroundTheme }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let time = 0;
    let lastTick = 0;
    let isHidden = document.hidden;

    const particles = Array.from({ length: 110 }, (_, i) => ({
      x: ((i * 137) % 100) * 0.01 * width,
      y: ((i * 97) % 100) * 0.01 * height,
      vx: ((i % 7) - 3) * 0.18,
      vy: ((i % 5) - 2) * 0.18,
      size: 0.8 + (i % 4) * 0.5,
      depth: 0.2 + (i % 6) * 0.15,
      color:
        i % 5 === 0
          ? '#fbbf24'
          : i % 4 === 0
          ? '#34d399'
          : i % 3 === 0
          ? '#38bdf8'
          : '#c084fc',
    }));

    const drawGlossyOrb = (x: number, y: number, r: number, c1: string, c2: string) => {
      const grad = ctx.createRadialGradient(x - r * 0.32, y - r * 0.32, r * 0.1, x, y, r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.28, c1);
      grad.addColorStop(1, c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawScene = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.48;
      const minDim = Math.min(width, height);

      if (theme === 'chatring') {
        const rx = Math.min(width * 0.38, 340);
        const ry = Math.min(height * 0.18, 145);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.18);
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        const nodes = [
          { type: 'chat', color: '#10b981', dark: '#064e3b' },
          { type: 'orb', color: '#38bdf8', dark: '#0c4a6e' },
          { type: 'phone', color: '#fbbf24', dark: '#78350f' },
          { type: 'orb', color: '#c084fc', dark: '#581c87' },
          { type: 'chat', color: '#34d399', dark: '#065f46' },
        ];
        nodes.forEach((n, idx) => {
          const angle = time * 0.45 + (idx * Math.PI * 2) / nodes.length;
          const x = Math.cos(angle) * rx;
          const y = Math.sin(angle) * ry + Math.sin(time * 1.4 + idx) * 10;
          ctx.save();
          ctx.translate(x, y);
          drawGlossyOrb(0, 0, 14, n.color, n.dark);
          ctx.restore();
        });
        ctx.restore();
      } else if (theme === 'galaxy') {
        particles.forEach((p, i) => {
          const angle = i * 1.2 + time * 0.12 * p.depth;
          const dist = 40 + (i * 23) % (minDim * 0.45);
          const x = cx + Math.cos(angle) * dist;
          const y = cy + Math.sin(angle) * dist * 0.55;
          ctx.globalAlpha = 0.3 + p.depth * 0.6;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else if (theme === 'leaves') {
        particles.forEach((p, i) => {
          const x = ((p.x + time * 20 * p.depth) % width);
          const y = ((p.y + time * 35 * p.depth) % height);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(time + i);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 158, 11, 0.35)' : 'rgba(16, 185, 129, 0.35)';
          ctx.beginPath();
          ctx.ellipse(0, 0, 8 * p.size, 4 * p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      } else if (theme === 'cube') {
        const half = Math.min(minDim * 0.22, 120);
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.lineWidth = 1.8;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.4);
        ctx.strokeRect(-half, -half, half * 2, half * 2);
        ctx.restore();
        drawGlossyOrb(cx + Math.sin(time) * 60, cy + Math.cos(time) * 50, 14, '#10b981', '#064e3b');
      } else if (theme === 'cybergrid') {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.lineWidth = 1;
        const step = 48;
        for (let x = 0; x < width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      } else if (theme === 'stardust') {
        particles.forEach((p, i) => {
          const x = (p.x + Math.sin(time + i) * 15) % width;
          const y = (p.y + Math.cos(time + i) * 15) % height;
          ctx.fillStyle = '#fbbf24';
          ctx.globalAlpha = 0.5 + Math.sin(time * 2 + i) * 0.4;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 1.2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else if (theme === 'aurora') {
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.25)';
        ctx.lineWidth = 3;
        for (let wave = 0; wave < 3; wave++) {
          ctx.beginPath();
          for (let x = 0; x < width; x += 15) {
            const y = cy + Math.sin(x * 0.003 + time + wave * 0.8) * 90 + wave * 40;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (theme === 'hologram') {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 110 + Math.sin(time * 2) * 15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 70 + Math.cos(time * 1.5) * 10, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // obsidian
        ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
        particles.forEach((p, i) => {
          const x = (p.x + time * 10) % width;
          const y = (p.y + time * 5) % height;
          ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#a855f7';
          ctx.globalAlpha = 0.25;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
    };

    const tick = (now: number) => {
      if (isHidden) return;
      if (now - lastTick >= 24) {
        lastTick = now;
        time += 0.024;
        drawScene();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !prefersReducedMotion) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      } else if (isHidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    drawScene();
    if (!prefersReducedMotion && !isHidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      data-testid={`bg-canvas-${theme}`}
      aria-hidden="true"
      className="block h-full w-full"
    />
  );
};

export const LiveBackground3D: React.FC<LiveBackground3DProps> = ({ theme }) => {
  return (
    <div
      data-bg-theme={theme}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        backgroundColor: '#000000',
      }}
    >
      <ThemeCanvas key={theme} theme={theme} />
    </div>
  );
};

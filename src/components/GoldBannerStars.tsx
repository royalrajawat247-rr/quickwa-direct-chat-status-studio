import React, { useEffect, useRef } from 'react';

interface StarParticle {
  baseX: number;
  baseY: number;
  orbitR: number;
  orbitSpeed: number;
  phase: number;
  driftSpeed: number;
  driftAmp: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  hue: 'gold' | 'cream' | 'amber';
}

/**
 * Lightweight GPU-friendly live <canvas> overlay rendering glowing golden stars
 * and sparks orbiting and drifting side-to-side behind the compact Pro Engine banner.
 * Respects prefers-reduced-motion and cleans up cleanly on unmount.
 */
export const GoldBannerStars: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const stars: StarParticle[] = Array.from({ length: 28 }, (_, i) => {
      const seed = (i + 1) * 9301;
      const rand = (offset: number) => Math.abs(Math.sin(seed + offset * 49297));
      const hues: StarParticle['hue'][] = ['gold', 'cream', 'amber'];
      return {
        baseX: rand(1),
        baseY: rand(2),
        orbitR: 6 + rand(3) * 16,
        orbitSpeed: (0.45 + rand(4) * 0.85) * (i % 2 === 0 ? 1 : -1),
        phase: rand(5) * Math.PI * 2,
        driftSpeed: 0.25 + rand(6) * 0.45,
        driftAmp: 10 + rand(7) * 26,
        radius: 1 + rand(8) * 1.9,
        alpha: 0.45 + rand(9) * 0.45,
        twinkleSpeed: 1.6 + rand(10) * 2.4,
        hue: hues[i % hues.length],
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawFrame = (tSec: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const x =
          s.baseX * width +
          Math.cos(tSec * s.orbitSpeed + s.phase) * s.orbitR +
          Math.sin(tSec * s.driftSpeed + s.phase * 1.3) * s.driftAmp;
        const y =
          s.baseY * height +
          Math.sin(tSec * s.orbitSpeed + s.phase) * (s.orbitR * 0.6);

        const wrappedX = ((x % (width + 20)) + (width + 20)) % (width + 20) - 10;
        const twinkle = 0.55 + 0.45 * Math.sin(tSec * s.twinkleSpeed + s.phase);
        const a = s.alpha * twinkle;

        const color =
          s.hue === 'cream'
            ? `rgba(255, 250, 224, ${a.toFixed(3)})`
            : s.hue === 'gold'
            ? `rgba(253, 224, 71, ${a.toFixed(3)})`
            : `rgba(251, 191, 36, ${a.toFixed(3)})`;

        // Soft glow halo
        const glowR = s.radius * 3.8;
        const grad = ctx.createRadialGradient(wrappedX, y, 0, wrappedX, y, glowR);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(wrappedX, y, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp spark core
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(wrappedX, y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle 4-point star glint on brighter particles
        if (s.radius > 1.75 && twinkle > 0.72) {
          ctx.strokeStyle = `rgba(255, 251, 235, ${(a * 0.75).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          const arm = s.radius * 2.8;
          ctx.beginPath();
          ctx.moveTo(wrappedX - arm, y);
          ctx.lineTo(wrappedX + arm, y);
          ctx.moveTo(wrappedX, y - arm);
          ctx.lineTo(wrappedX, y + arm);
          ctx.stroke();
        }
      }
    };

    if (prefersReduced) {
      drawFrame(1.4);
    } else {
      const start = performance.now();
      const loop = (now: number) => {
        drawFrame((now - start) * 0.001);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="gold-banner-stars-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

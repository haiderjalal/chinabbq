'use client';

import { useEffect, useRef } from 'react';

// Rising embers drawn on a canvas: the "live fire" feel behind the hero.
export default function EmberCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const COUNT = 70;
    let w = 0, h = 0, dpr = 1, raf = 0, parts = [];

    const make = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 12,
      r: Math.random() * 2.2 + 0.6,
      vy: Math.random() * 0.9 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      life: 0,
      hue: Math.random() * 30 + 8,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.y * 0.02) * 0.35;
        p.life += 0.0035;
        if (p.y < -12 || p.life > 1) Object.assign(p, make(false));
        const alpha = Math.sin(Math.min(p.life, 1) * Math.PI) * 0.9;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${alpha})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(255, 110, 30, 0.8)';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    parts = Array.from({ length: COUNT }, () => make(true));
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="ember-canvas" aria-hidden="true" />;
}

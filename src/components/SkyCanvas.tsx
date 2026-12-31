import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export type SkyMode = 'countdown' | 'celebration' | 'letter' | 'delhi' | 'finale' | 'curtain';

export interface SkyCanvasHandle {
  triggerHeartBurst: (x: number, y: number, count?: number) => void;
  triggerFireworkPop: (x: number, y: number) => void;
  triggerFireworkSalvo: (count?: number) => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  hue: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  kind: 'circle' | 'heart' | 'sparkle';
  rotation: number;
  spin: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Petal {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swaySpeed: number;
  rot: number;
  rotSpeed: number;
  color: string;
  opacity: number;
}

interface Confetti {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  rot: number;
  rotSpeed: number;
  color: string;
  opacity: number;
  swayPhase: number;
}

interface AmbientHeart {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayPhase: number;
  opacity: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const FIREWORK_PALETTES = [
  ['#fff4d4', '#f5d89a', '#e6be6a', '#ffb8d0'],
  ['#ffe4ef', '#ffb8d0', '#f48fb1', '#f5d89a'],
  ['#ede3ff', '#d8c2ff', '#ffb8d0', '#fff4d4'],
  ['#fae8d2', '#f2c6c2', '#e5989b', '#ffd573'],
];

const PETAL_COLORS = ['#f9a8c4', '#f48fb1', '#e57399', '#f7c1d3', '#d9537b'];
const CONFETTI_COLORS = ['#f5d89a', '#ffb8d0', '#d8c2ff', '#fff4d4', '#f48fb1', '#e5989b'];

function drawHeartPath(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  const top = size * 0.3;
  ctx.moveTo(x, y + top);
  ctx.bezierCurveTo(x, y, x - size, y, x - size, y + top);
  ctx.bezierCurveTo(x - size, y + size * 0.9, x, y + size * 1.25, x, y + size * 1.55);
  ctx.bezierCurveTo(x, y + size * 1.25, x + size, y + size * 0.9, x + size, y + top);
  ctx.bezierCurveTo(x + size, y, x, y, x, y + top);
  ctx.closePath();
}

export const SkyCanvas = forwardRef<SkyCanvasHandle, { mode: SkyMode }>(function SkyCanvas(
  { mode },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<SkyMode>(mode);
  const sparksRef = useRef<Spark[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useImperativeHandle(ref, () => ({
    triggerHeartBurst: (x: number, y: number, count = 42) => {
      const colors = ['#ff85b3', '#ffb8d0', '#f5d89a', '#fff4d4', '#e5989b', '#d8c2ff'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 2.0 + Math.random() * 5.8;
        const isHeart = i % 2 === 0;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: isHeart ? 4 + Math.random() * 6 : 2 + Math.random() * 3.2,
          color: colors[i % colors.length],
          gravity: isHeart ? 0.075 : 0.1,
          drag: 0.965,
          kind: isHeart ? 'heart' : 'sparkle',
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.08,
        });
      }
      // Subtle center glow flash
      for (let j = 0; j < 10; j++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 2.2;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.025,
          size: 3 + Math.random() * 4,
          color: '#fff8e6',
          gravity: 0.02,
          drag: 0.95,
          kind: 'circle',
          rotation: 0,
          spin: 0,
        });
      }
    },
    triggerFireworkPop: (x: number, y: number) => {
      const isMobile = window.innerWidth < 768;
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const isHeart = Math.random() < 0.25;
      const count = isMobile ? 38 : 58;

      if (isHeart) {
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const scale = isMobile ? 0.2 : 0.25;
          sparksRef.current.push({
            x,
            y,
            vx: hx * scale * (0.9 + Math.random() * 0.18),
            vy: hy * scale * (0.9 + Math.random() * 0.18),
            alpha: 1,
            decay: 0.015 + Math.random() * 0.01,
            size: 2.2 + Math.random() * 1.6,
            color: i % 3 === 0 ? '#f5d89a' : '#ff99be',
            gravity: 0.04,
            drag: 0.96,
            kind: i % 5 === 0 ? 'heart' : 'circle',
            rotation: Math.random() * Math.PI,
            spin: 0.04,
          });
        }
      } else {
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
          const ringBoost = i % 2 === 0 ? 1 : 0.62;
          const speed = (2.2 + Math.random() * 4.0) * ringBoost * (isMobile ? 0.85 : 1);
          sparksRef.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.014 + Math.random() * 0.012,
            size: 1.8 + Math.random() * 2.4,
            color: palette[i % palette.length],
            gravity: 0.06,
            drag: 0.958,
            kind: i % 7 === 0 ? 'sparkle' : 'circle',
            rotation: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.09,
          });
        }
      }

      // Bright core pop flash
      for (let j = 0; j < 12; j++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.4;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.032,
          size: 3 + Math.random() * 3.5,
          color: '#fffaf0',
          gravity: 0.015,
          drag: 0.94,
          kind: 'circle',
          rotation: 0,
          spin: 0,
        });
      }
    },
    triggerFireworkSalvo: (count = 5) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      for (let i = 0; i < count; i++) {
        const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
        rocketsRef.current.push({
          x: w * (0.12 + Math.random() * 0.76),
          y: h + 10 + i * 18,
          targetY: h * (0.12 + Math.random() * 0.34),
          vy: -(7.2 + Math.random() * 3.6),
          color: palette[1],
          trail: [],
        });
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const starCount = isMobile ? 85 : 155;
    const starHues = ['#fffaf0', '#ffe9f2', '#e7dcff', '#f9e2b3'];
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.025,
      hue: starHues[Math.floor(Math.random() * starHues.length)],
    }));

    const petalCount = isMobile ? 18 : 30;
    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 6,
      vy: 0.45 + Math.random() * 0.85,
      vx: -0.2 + Math.random() * 0.4,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.015 + Math.random() * 0.02,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.028,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      opacity: 0.45 + Math.random() * 0.42,
    }));

    const confettiCount = isMobile ? 36 : 70;
    const confetti: Confetti[] = Array.from({ length: confettiCount }, () => ({
      x: Math.random() * width,
      y: -Math.random() * height,
      w: 4 + Math.random() * 5,
      h: 8 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 1.3 + Math.random() * 2.1,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.09,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      opacity: 0.72 + Math.random() * 0.25,
      swayPhase: Math.random() * Math.PI * 2,
    }));

    const ambientHearts: AmbientHeart[] = Array.from({ length: isMobile ? 10 : 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 5.5,
      vy: -(0.28 + Math.random() * 0.42),
      vx: (Math.random() - 0.5) * 0.25,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.16 + Math.random() * 0.26,
      color: Math.random() > 0.35 ? '#ffb8d0' : '#f5d89a',
    }));

    let shootingStar: ShootingStar | null = null;
    let lastFireworkTime = 0;
    let lastShootTime = 0;
    let rafId = 0;

    const explodeRocket = (rx: number, ry: number, shapeHint?: 'heart') => {
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const isHeart = shapeHint === 'heart' || Math.random() < 0.22;
      const count = isMobile ? 42 : 68;

      if (isHeart) {
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const scale = isMobile ? 0.22 : 0.28;
          sparksRef.current.push({
            x: rx,
            y: ry,
            vx: hx * scale * (0.94 + Math.random() * 0.12),
            vy: hy * scale * (0.94 + Math.random() * 0.12),
            alpha: 1,
            decay: 0.011 + Math.random() * 0.008,
            size: 2.3 + Math.random() * 1.4,
            color: i % 3 === 0 ? '#f5d89a' : '#ff99be',
            gravity: 0.032,
            drag: 0.962,
            kind: 'circle',
            rotation: 0,
            spin: 0,
          });
        }
      } else {
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const speed = (1.8 + Math.random() * 3.8) * (isMobile ? 0.86 : 1);
          sparksRef.current.push({
            x: rx,
            y: ry,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.01 + Math.random() * 0.011,
            size: 1.6 + Math.random() * 2.2,
            color: palette[i % palette.length],
            gravity: 0.048,
            drag: 0.968,
            kind: i % 9 === 0 ? 'sparkle' : 'circle',
            rotation: Math.random() * Math.PI,
            spin: 0.05,
          });
        }
      }
    };

    const spawnRocket = () => {
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      rocketsRef.current.push({
        x: width * (0.1 + Math.random() * 0.8),
        y: height + 10,
        targetY: height * (0.11 + Math.random() * 0.34),
        vy: -(6.8 + Math.random() * 3.2),
        color: palette[0],
        trail: [],
      });
    };

    const render = (ts: number) => {
      const m = modeRef.current;
      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += prefersReducedMotion ? 0 : s.speed;
        const alpha = 0.28 + 0.68 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x % width, s.y % height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Shooting Star occasionally
      if (!prefersReducedMotion && ts - lastShootTime > 6500 && !shootingStar && Math.random() < 0.03) {
        lastShootTime = ts;
        shootingStar = {
          x: Math.random() * width * 0.7,
          y: Math.random() * height * 0.32,
          vx: 9 + Math.random() * 4,
          vy: 3.6 + Math.random() * 2,
          length: 90 + Math.random() * 55,
          life: 0,
          maxLife: 45,
        };
      }
      if (shootingStar) {
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life += 1;
        const p = 1 - shootingStar.life / shootingStar.maxLife;
        if (p <= 0) {
          shootingStar = null;
        } else {
          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            shootingStar.x - shootingStar.length,
            shootingStar.y - shootingStar.length * (shootingStar.vy / shootingStar.vx)
          );
          grad.addColorStop(0, `rgba(255, 244, 212, ${p * 0.9})`);
          grad.addColorStop(1, 'rgba(255, 184, 208, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(
            shootingStar.x - shootingStar.length,
            shootingStar.y - shootingStar.length * (shootingStar.vy / shootingStar.vx)
          );
          ctx.stroke();
        }
      }

      // 3. Ambient Floating Hearts
      if (!prefersReducedMotion) {
        for (let i = 0; i < ambientHearts.length; i++) {
          const h = ambientHearts[i];
          h.swayPhase += 0.018;
          h.y += h.vy;
          h.x += h.vx + Math.sin(h.swayPhase) * 0.32;
          if (h.y < -30) {
            h.y = height + 24;
            h.x = Math.random() * width;
          }
          ctx.save();
          ctx.globalAlpha = m === 'celebration' || m === 'finale' ? h.opacity * 1.4 : h.opacity * 0.85;
          ctx.fillStyle = h.color;
          drawHeartPath(ctx, h.x, h.y, h.size);
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Fireworks spawning
      if (!prefersReducedMotion) {
        const interval =
          m === 'celebration' ? 680 : m === 'finale' ? 1150 : m === 'delhi' ? 2800 : 0;
        if (interval > 0 && ts - lastFireworkTime > interval) {
          lastFireworkTime = ts;
          spawnRocket();
          if (m === 'celebration' && Math.random() < 0.45) {
            spawnRocket();
          }
        }
      }

      // Update & draw rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();
        r.y += r.vy;
        r.vy *= 0.985;

        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let k = 1; k < r.trail.length; k++) {
            ctx.lineTo(r.trail[k].x, r.trail[k].y);
          }
          ctx.strokeStyle = 'rgba(255, 232, 180, 0.45)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        ctx.fillStyle = '#fff6dc';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.2) {
          explodeRocket(r.x, r.y);
          rocketsRef.current.splice(i, 1);
        }
      }

      // 5. Confetti in celebration mode
      if (!prefersReducedMotion && m === 'celebration') {
        for (let i = 0; i < confetti.length; i++) {
          const c = confetti[i];
          c.swayPhase += 0.04;
          c.x += c.vx + Math.sin(c.swayPhase) * 0.7;
          c.y += c.vy;
          c.rot += c.rotSpeed;
          if (c.y > height + 20) {
            c.y = -20;
            c.x = Math.random() * width;
          }
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = c.opacity;
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }
      }

      // 6. Floating Rose Petals (letter, finale, curtain)
      if (!prefersReducedMotion && (m === 'letter' || m === 'finale' || m === 'curtain')) {
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.swayPhase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.65;
          p.y += p.vy;
          p.rot += p.rotSpeed;
          if (p.y > height + 26) {
            p.y = -24;
            p.x = Math.random() * width;
          }
          if (p.x < -24) p.x = width + 20;
          if (p.x > width + 24) p.x = -20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 7. Sparks & Heart Explosion Particles
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const sp = sparksRef.current[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= sp.drag;
        sp.vy = sp.vy * sp.drag + sp.gravity;
        sp.alpha -= sp.decay;
        sp.rotation += sp.spin;

        if (sp.alpha <= 0.01) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = sp.color;
        if (sp.kind === 'heart') {
          ctx.translate(sp.x, sp.y);
          ctx.rotate(sp.rotation * 0.35);
          drawHeartPath(ctx, 0, -sp.size * 0.6, sp.size * 0.72);
          ctx.fill();
        } else if (sp.kind === 'sparkle') {
          ctx.translate(sp.x, sp.y);
          ctx.rotate(sp.rotation);
          const s = sp.size * 1.3;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.32, -s * 0.32);
          ctx.lineTo(s, 0);
          ctx.lineTo(s * 0.32, s * 0.32);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.32, s * 0.32);
          ctx.lineTo(-s, 0);
          ctx.lineTo(-s * 0.32, -s * 0.32);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] h-full w-full"
    />
  );
});

import { useEffect, useRef } from 'react';
import type { CanvasMode, ScenePalette } from '../data/letterData';
import { hexToRgb, lerpColor } from '../utils/navigation';

interface CosmicCanvasProps {
  mode: CanvasMode;
  palette: ScenePalette;
  step: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  alpha: number;
  warm: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  life: number;
  maxLife: number;
  hue: string;
}

interface FireworkBurst {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  color: string;
  sparks: { angle: number; speed: number; size: number }[];
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

export function CosmicCanvas({ mode, palette, step }: CosmicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    mode,
    targetTop: hexToRgb(palette.top),
    targetMid: hexToRgb(palette.mid),
    targetBottom: hexToRgb(palette.bottom),
    targetAccent: hexToRgb(palette.accent),
    currentTop: hexToRgb(palette.top),
    currentMid: hexToRgb(palette.mid),
    currentBottom: hexToRgb(palette.bottom),
    currentAccent: hexToRgb(palette.accent),
    step,
  });

  useEffect(() => {
    stateRef.current.mode = mode;
    stateRef.current.targetTop = hexToRgb(palette.top);
    stateRef.current.targetMid = hexToRgb(palette.mid);
    stateRef.current.targetBottom = hexToRgb(palette.bottom);
    stateRef.current.targetAccent = hexToRgb(palette.accent);
    stateRef.current.step = step;
  }, [mode, palette, step]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Deterministic starfield so transitions stay serene and anchored
    const stars: Star[] = Array.from({ length: 135 }, (_, i) => {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 1.3) * 24634.6345;
      const s3 = Math.sin(i * 45.164 + 2.7) * 19283.1234;
      const f1 = s1 - Math.floor(s1);
      const f2 = s2 - Math.floor(s2);
      const f3 = s3 - Math.floor(s3);
      return {
        x: f1,
        y: f2,
        r: 0.6 + f3 * 1.55,
        phase: f1 * Math.PI * 2,
        speed: 0.4 + f2 * 1.1,
        alpha: 0.25 + f3 * 0.65,
        warm: i % 3 === 0,
      };
    });

    const particles: Particle[] = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (Math.sin(i * 3.1) * 0.15) / 100,
      vy: (-0.08 - ((i % 7) * 0.02)) / 100,
      size: 1.5 + (i % 4) * 1.1,
      phase: i * 0.85,
      life: (i % 10) / 10,
      maxLife: 1,
      hue: i % 2 === 0 ? '#f4cc7c' : '#9ee0b8',
    }));

    const ripples: Ripple[] = [
      { x: 0.5, y: 0.72, r: 10, maxR: 260, alpha: 0.45 },
      { x: 0.5, y: 0.72, r: 110, maxR: 260, alpha: 0.25 },
      { x: 0.5, y: 0.72, r: 200, maxR: 260, alpha: 0.12 },
    ];

    const fireworks: FireworkBurst[] = [];
    let lastFireworkTime = 0;

    const spawnFirework = (t: number) => {
      const colors = ['#f7cf73', '#f5a97f', '#ffe9b8', '#9bc6f5', '#f2b880'];
      const color = colors[Math.floor((t * 1.7) % colors.length)];
      const count = 26;
      const sparks = Array.from({ length: count }, (_, idx) => {
        const angle = (idx / count) * Math.PI * 2 + (idx % 3) * 0.05;
        const speed = 1.1 + ((idx * 17) % 10) * 0.16;
        return { angle, speed, size: 1.2 + (idx % 3) * 0.55 };
      });
      const fx = 0.16 + (((Math.sin(t * 1.37) + 1) * 0.5) * 0.68);
      const fy = 0.14 + (((Math.cos(t * 0.91) + 1) * 0.5) * 0.28);
      fireworks.push({
        x: fx * width,
        y: fy * height,
        age: 0,
        maxAge: 2.8,
        color,
        sparks,
      });
    };

    let startTime = performance.now();
    let lastDrawTime = 0;

    const draw = (now: number) => {
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
        if (document.hidden || (lastDrawTime !== 0 && now - lastDrawTime < 32)) {
          return;
        }
      }
      lastDrawTime = now;
      const elapsed = (now - startTime) / 1000;
      const st = stateRef.current;

      // Smooth palette interpolation
      const blend = prefersReducedMotion ? 1 : 0.085;
      st.currentTop = lerpColor(st.currentTop, st.targetTop, blend);
      st.currentMid = lerpColor(st.currentMid, st.targetMid, blend);
      st.currentBottom = lerpColor(st.currentBottom, st.targetBottom, blend);
      st.currentAccent = lerpColor(st.currentAccent, st.targetAccent, blend);

      const rgb = (c: [number, number, number], a = 1) =>
        `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${a})`;

      // 1. Sky vertical gradient
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, rgb(st.currentTop));
      grad.addColorStop(0.55, rgb(st.currentMid));
      grad.addColorStop(1, rgb(st.currentBottom));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric glow near center stage
      const cx = width * 0.5;
      const cy = height * 0.4;
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.55);
      glow.addColorStop(0, rgb(st.currentAccent, st.mode === 'intimate_glow' ? 0.16 : 0.08));
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle astronomical orbital astrolabe rings in background
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = rgb(st.currentAccent, 0.075);
      ctx.lineWidth = 1;
      const baseRadius = Math.min(width, height) * 0.34;

      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * 1.35, baseRadius * 0.52, -0.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.setLineDash([3, 7]);
      ctx.arc(0, 0, baseRadius * 1.05, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving celestial marker dot along the outer orbital ring
      const orbAngle = elapsed * 0.14;
      const ox = Math.cos(orbAngle) * baseRadius * 1.05;
      const oy = Math.sin(orbAngle) * baseRadius * 1.05;
      ctx.fillStyle = rgb(st.currentAccent, 0.35);
      ctx.beginPath();
      ctx.arc(ox, oy, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = s.x * width;
        const sy = s.y * height;
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * s.speed + s.phase);
        const alpha = s.alpha * twinkle;
        ctx.fillStyle = s.warm
          ? rgb(st.currentAccent, Math.min(1, alpha + 0.1))
          : `rgba(242, 245, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Contextual physics & poetic atmosphere layers
      switch (st.mode) {
        case 'starfield_letters': {
          // Subtle floating glowing paper sparkles orbiting softly near side margins
          ctx.save();
          for (let i = 0; i < 10; i++) {
            const p = particles[i];
            const t = (elapsed * 0.06 + p.phase) % 1;
            const sideX = i % 2 === 0 ? 0.08 + (p.x * 0.22) : 0.7 + (p.x * 0.22);
            const px = (sideX + Math.sin(elapsed * 0.4 + p.phase) * 0.025) * width;
            const py = ((1 - t) * 0.85 + 0.08) * height;
            const a = Math.sin(t * Math.PI) * 0.17;
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(Math.sin(elapsed * 0.6 + i) * 0.35);
            ctx.strokeStyle = `rgba(246, 232, 198, ${a.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.strokeRect(-7, -5, 14, 10);
            ctx.beginPath();
            ctx.moveTo(-7, -5);
            ctx.lineTo(0, 1);
            ctx.lineTo(7, -5);
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();
          break;
        }

        case 'indigo_longing': {
          // Gentle occasional shooting star across upper sky
          const cycle = elapsed % 5.5;
          if (cycle < 1.3) {
            const prog = cycle / 1.3;
            const startX = width * 0.18;
            const startY = height * 0.16;
            const dx = width * 0.36;
            const dy = height * 0.14;
            const headX = startX + dx * prog;
            const headY = startY + dy * prog;
            const tailX = headX - dx * 0.14;
            const tailY = headY - dy * 0.14;
            const lineGrad = ctx.createLinearGradient(tailX, tailY, headX, headY);
            lineGrad.addColorStop(0, 'rgba(180, 214, 255, 0)');
            lineGrad.addColorStop(1, `rgba(220, 238, 255, ${(Math.sin(prog * Math.PI) * 0.65).toFixed(3)})`);
            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(headX, headY);
            ctx.stroke();
          }
          break;
        }

        case 'warm_hearth':
        case 'lotus_clouds':
        case 'crimson_dawn': {
          // Warm rising golden embers / floating lantern sparks
          for (let i = 0; i < 22; i++) {
            const p = particles[i];
            const progress = (elapsed * (0.04 + (i % 5) * 0.01) + p.phase) % 1;
            const px = (p.x + Math.sin(elapsed * 0.7 + p.phase) * 0.025) * width;
            const py = (1 - progress) * height;
            const alpha = Math.sin(progress * Math.PI) * 0.45;
            ctx.fillStyle = rgb(st.currentAccent, alpha);
            ctx.beginPath();
            ctx.arc(px, py, p.size * 0.85, 0, Math.PI * 2);
            ctx.fill();
          }
          break;
        }

        case 'ripple_gravity': {
          // Expanding teardrop gravity/surface ripples
          ctx.save();
          for (const rip of ripples) {
            rip.r += prefersReducedMotion ? 0 : 0.75;
            if (rip.r > rip.maxR) {
              rip.r = 12;
            }
            const progress = rip.r / rip.maxR;
            const alpha = (1 - progress) * 0.25;
            ctx.strokeStyle = `rgba(155, 210, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(width * rip.x, height * rip.y, rip.r * 1.6, rip.r * 0.48, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'frost_crystal': {
          // Delicate frozen crystalline starlight motes
          ctx.save();
          for (let i = 0; i < 18; i++) {
            const p = particles[i];
            const px = p.x * width;
            const py = ((p.y + elapsed * 0.015) % 1) * height;
            const r = 3 + (i % 3) * 1.8;
            ctx.strokeStyle = 'rgba(195, 228, 255, 0.22)';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            for (let arm = 0; arm < 3; arm++) {
              const a = (arm * Math.PI) / 3 + elapsed * 0.15;
              ctx.moveTo(px - Math.cos(a) * r, py - Math.sin(a) * r);
              ctx.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r);
            }
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'golden_spirals': {
          // Soft parametric golden spirals echoing curls & Fibonacci orbits
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(elapsed * 0.08);
          ctx.strokeStyle = rgb(st.currentAccent, 0.14);
          ctx.lineWidth = 1.1;
          for (let s = 0; s < 2; s++) {
            ctx.beginPath();
            const offset = s * Math.PI;
            for (let a = 0; a < Math.PI * 4.5; a += 0.12) {
              const rad = 16 * Math.exp(0.19 * a);
              if (rad > Math.min(width, height) * 0.52) break;
              const x = Math.cos(a + offset) * rad;
              const y = Math.sin(a + offset) * rad;
              if (a === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'deep_telescope':
        case 'observatory_questions': {
          // Subtle constellation lines connecting nearby upper stars
          ctx.save();
          ctx.strokeStyle = rgb(st.currentAccent, 0.11);
          ctx.lineWidth = 0.8;
          for (let i = 0; i < 28; i++) {
            const a = stars[i];
            const b = stars[i + 1];
            const dx = (a.x - b.x) * width;
            const dy = (a.y - b.y) * height;
            if (Math.hypot(dx, dy) < 165) {
              ctx.beginPath();
              ctx.moveTo(a.x * width, a.y * height);
              ctx.lineTo(b.x * width, b.y * height);
              ctx.stroke();
            }
          }
          ctx.restore();
          break;
        }

        case 'moonlit_garden': {
          // Gentle fireflies floating over the moonlit ET garden
          for (let i = 0; i < 24; i++) {
            const p = particles[i];
            const fx = (p.x + Math.sin(elapsed * 0.55 + p.phase) * 0.03) * width;
            const fy = (0.35 + p.y * 0.6 + Math.cos(elapsed * 0.7 + p.phase) * 0.025) * height;
            const pulse = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.1 + p.phase));
            ctx.fillStyle = `rgba(182, 245, 198, ${pulse.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(fx, fy, 1.8 + (i % 2) * 0.9, 0, Math.PI * 2);
            ctx.fill();
          }
          break;
        }

        case 'sound_waves': {
          // Gentle acoustic standing waves for tongue-twisters & laughter
          ctx.save();
          for (let w = 0; w < 3; w++) {
            ctx.beginPath();
            const baseY = height * (0.36 + w * 0.055);
            const amp = 10 + w * 5;
            ctx.strokeStyle = rgb(st.currentAccent, 0.14 - w * 0.03);
            ctx.lineWidth = 1.1;
            for (let x = 0; x <= width; x += 12) {
              const y =
                baseY +
                Math.sin((x / width) * Math.PI * (4 + w) + elapsed * (1.4 + w * 0.35)) *
                  amp *
                  Math.sin((x / width) * Math.PI);
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'celestial_clock': {
          // Fine brass clockwork meridian ticks around central astrolabe
          ctx.save();
          ctx.translate(cx, cy);
          const r = Math.min(width, height) * 0.38;
          ctx.strokeStyle = rgb(st.currentAccent, 0.14);
          for (let tick = 0; tick < 60; tick++) {
            const ang = (tick / 60) * Math.PI * 2 + elapsed * 0.03;
            const len = tick % 5 === 0 ? 11 : 5;
            ctx.lineWidth = tick % 5 === 0 ? 1.2 : 0.7;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * (r - len), Math.sin(ang) * (r - len));
            ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'spacetime_horizon': {
          // Subtle horizon light-cone rays converging toward the warm horizon
          ctx.save();
          const horizonY = height * 0.62;
          ctx.strokeStyle = rgb(st.currentAccent, 0.08);
          ctx.lineWidth = 0.9;
          for (let i = -5; i <= 5; i++) {
            ctx.beginPath();
            ctx.moveTo(cx, horizonY);
            ctx.lineTo(cx + i * (width * 0.16), height);
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'storm_shield': {
          // Soft diagonal starlight rain deflected away from center
          ctx.save();
          ctx.strokeStyle = 'rgba(186, 212, 240, 0.16)';
          ctx.lineWidth = 1;
          for (let i = 0; i < 28; i++) {
            const p = particles[i];
            const rx = ((p.x * width + elapsed * 45) % (width + 80)) - 40;
            const ry = ((p.y * height + elapsed * 210) % (height + 80)) - 40;
            const distFromCenter = Math.hypot(rx - cx, ry - cy);
            if (distFromCenter < Math.min(width, height) * 0.22) continue;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 7, ry + 18);
            ctx.stroke();
          }
          ctx.restore();
          break;
        }

        case 'infinite_orbit': {
          // Luminous particles gliding along an infinity lemniscate (∞)
          ctx.save();
          ctx.translate(cx, cy);
          const scale = Math.min(width * 0.34, 290);
          ctx.strokeStyle = rgb(st.currentAccent, 0.13);
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          for (let t = 0; t <= Math.PI * 2 + 0.05; t += 0.06) {
            const denom = 1 + Math.sin(t) * Math.sin(t);
            const lx = (scale * Math.cos(t)) / denom;
            const ly = (scale * Math.sin(t) * Math.cos(t)) / denom;
            if (t === 0) ctx.moveTo(lx, ly);
            else ctx.lineTo(lx, ly);
          }
          ctx.stroke();

          // Orbiting dual starlights along the infinity curve
          for (let k = 0; k < 2; k++) {
            const t = elapsed * 0.55 + k * Math.PI;
            const denom = 1 + Math.sin(t) * Math.sin(t);
            const lx = (scale * Math.cos(t)) / denom;
            const ly = (scale * Math.sin(t) * Math.cos(t)) / denom;
            ctx.fillStyle = k === 0 ? 'rgba(130, 190, 255, 0.7)' : 'rgba(247, 190, 120, 0.75)';
            ctx.beginPath();
            ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          break;
        }

        case 'new_year_fireworks': {
          if (!prefersReducedMotion && elapsed - lastFireworkTime > 1.35) {
            spawnFirework(elapsed);
            lastFireworkTime = elapsed;
          }
          if (fireworks.length === 0) {
            spawnFirework(1.2);
            spawnFirework(3.1);
          }
          for (let i = fireworks.length - 1; i >= 0; i--) {
            const fw = fireworks[i];
            fw.age += prefersReducedMotion ? 0 : 0.016;
            const progress = fw.age / fw.maxAge;
            if (progress >= 1) {
              fireworks.splice(i, 1);
              continue;
            }
            const alpha = Math.max(0, (1 - progress) * 0.85);
            for (const sp of fw.sparks) {
              const dist = sp.speed * 58 * Math.pow(progress, 0.65);
              const sx = fw.x + Math.cos(sp.angle) * dist;
              const sy = fw.y + Math.sin(sp.angle) * dist + progress * progress * 34;
              ctx.globalAlpha = alpha;
              ctx.fillStyle = fw.color;
              ctx.beginPath();
              ctx.arc(sx, sy, sp.size * (1 - progress * 0.4), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.globalAlpha = 1;
          }
          break;
        }

        default:
          break;
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="cosmic-canvas"
      className="fixed inset-0 h-full w-full pointer-events-none select-none"
    />
  );
}

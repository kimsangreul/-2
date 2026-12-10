import { useEffect, useRef } from 'react';

export type SnowIntensity = 'gentle' | 'medium' | 'heavy';

export interface SparkleEmitter {
  emitTrail: (x: number, y: number, count?: number) => void;
  emitBurst: (x: number, y: number, count?: number) => void;
}

interface WinterSkyCanvasProps {
  snowIntensity: SnowIntensity;
  emitterRef: React.MutableRefObject<SparkleEmitter | null>;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  isCross: boolean;
}

interface FallingPhoto {
  x: number;
  y: number;
  size: number;
  depth: 0 | 1 | 2;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  tiltAmp: number;
  tiltFreq: number;
  alpha: number;
  flipX: boolean;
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

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  isStar: boolean;
}

const PHOTO_COUNT: Record<SnowIntensity, number> = {
  gentle: 16,
  medium: 30,
  heavy: 52,
};

const FALL_SPEED_MULT: Record<SnowIntensity, number> = {
  gentle: 0.72,
  medium: 1.0,
  heavy: 1.45,
};

const STAR_COLORS = ['#FFFDF5', '#E8F1FF', '#FDE9B2', '#D4E4FF'];
const SPARKLE_COLORS = ['#FDE68A', '#FBBF24', '#FFFBEB', '#BAE6FD', '#F9A8D4'];
const CUTOUT_SRC = '/src/assets/images/child_cutout_chroma_1796869450308.jpg';

/**
 * Strips the solid chroma-key green background into a crisp transparent cutout
 * with green-spill suppression around hair strands and tight cropping.
 */
function buildTransparentCutout(img: HTMLImageElement): HTMLCanvasElement {
  const workSize = 360;
  const workCanvas = document.createElement('canvas');
  workCanvas.width = workSize;
  workCanvas.height = workSize;
  const wctx = workCanvas.getContext('2d');
  if (!wctx) return workCanvas;

  wctx.drawImage(img, 0, 0, workSize, workSize);
  const imageData = wctx.getImageData(0, 0, workSize, workSize);
  const data = imageData.data;

  let minX = workSize;
  let minY = workSize;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < workSize; y++) {
    for (let x = 0; x < workSize; x++) {
      const idx = (y * workSize + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const maxRB = r > b ? r : b;
      const greenExcess = g - maxRB;

      if (greenExcess > 82) {
        data[idx + 3] = 0;
      } else if (greenExcess > 14) {
        const t = (greenExcess - 14) / (82 - 14);
        const alpha = Math.max(0, Math.min(255, Math.round(255 * (1 - t * t))));
        data[idx + 3] = alpha;
        // Despill green fringe on semi-transparent hair strands
        data[idx + 1] = Math.min(g, Math.round(maxRB * 0.94 + 4));
      } else if (greenExcess > 4) {
        // Subtle despill even on opaque edge pixels
        data[idx + 1] = Math.min(g, maxRB + 4);
      }

      if (data[idx + 3] > 18) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Smoothly round and soften the bottom contour into a gentle curved bust
  // so there is no flat horizontal table cut-line
  if (maxX > minX && maxY > minY) {
    const contentW = maxX - minX + 1;
    const contentH = maxY - minY + 1;
    const cx = minX + contentW * 0.5;
    const cy = minY + contentH * 0.46;
    const rx = contentW * 0.53;
    const ry = contentH * 0.52;

    let newMinX = workSize;
    let newMinY = workSize;
    let newMaxX = 0;
    let newMaxY = 0;

    for (let y = minY; y <= maxY; y++) {
      const ny = (y - minY) / contentH;
      const vWeight = Math.max(0, Math.min(1, (ny - 0.5) / 0.18));
      const smoothV = vWeight * vWeight * (3 - 2 * vWeight);

      for (let x = minX; x <= maxX; x++) {
        const idx = (y * workSize + x) * 4;
        if (smoothV > 0 && data[idx + 3] > 0) {
          const dx = (x - cx) / rx;
          const dy = Math.max(0, (y - cy) / ry);
          const dist = Math.hypot(dx, dy);

          if (dist > 0.74) {
            const fadeT = Math.max(0, Math.min(1, (dist - 0.74) / (0.99 - 0.74)));
            const arcAlpha = 1 - fadeT * fadeT * (3 - 2 * fadeT);
            const finalMask = 1 - smoothV * (1 - arcAlpha);
            data[idx + 3] = Math.round(data[idx + 3] * finalMask);
          }
        }

        if (data[idx + 3] > 8) {
          if (x < newMinX) newMinX = x;
          if (x > newMaxX) newMaxX = x;
          if (y < newMinY) newMinY = y;
          if (y > newMaxY) newMaxY = y;
        }
      }
    }

    if (newMaxX > newMinX && newMaxY > newMinY) {
      minX = newMinX;
      minY = newMinY;
      maxX = newMaxX;
      maxY = newMaxY;
    }
  }

  wctx.putImageData(imageData, 0, 0);

  if (maxX <= minX || maxY <= minY) {
    return workCanvas;
  }

  const pad = 4;
  const cropW = maxX - minX + 1 + pad * 2;
  const cropH = maxY - minY + 1 + pad * 2;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = cropW;
  outCanvas.height = cropH;
  const octx = outCanvas.getContext('2d');
  if (octx) {
    octx.drawImage(
      workCanvas,
      minX,
      minY,
      maxX - minX + 1,
      maxY - minY + 1,
      pad,
      pad,
      maxX - minX + 1,
      maxY - minY + 1
    );
  }
  return outCanvas;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(0, 0, size, 0);
  ctx.quadraticCurveTo(0, 0, 0, size);
  ctx.quadraticCurveTo(0, 0, -size, 0);
  ctx.quadraticCurveTo(0, 0, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function WinterSkyCanvas({ snowIntensity, emitterRef }: WinterSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensityRef = useRef<SnowIntensity>(snowIntensity);

  useEffect(() => {
    intensityRef.current = snowIntensity;
  }, [snowIntensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cutoutSprite: HTMLCanvasElement | null = null;
    let spriteAspect = 1;

    let renderOnce: (() => void) | null = null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const processed = buildTransparentCutout(img);
      cutoutSprite = processed;
      spriteAspect = processed.width / Math.max(1, processed.height);
      if (prefersReducedMotion && renderOnce) {
        renderOnce();
      }
    };
    img.src = CUTOUT_SRC;

    const stars: Star[] = [];
    const photos: FallingPhoto[] = [];
    const sparkles: SparkleParticle[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootingStarAt = performance.now() + 3200;

    let targetWind = 0;
    let currentWind = 0;
    let lastPointerX: number | null = null;

    const createPhoto = (randomY: boolean): FallingPhoto => {
      const roll = Math.random();
      const depth: 0 | 1 | 2 = roll < 0.36 ? 0 : roll < 0.74 ? 1 : 2;
      const size =
        depth === 0
          ? 26 + Math.random() * 12
          : depth === 1
          ? 44 + Math.random() * 16
          : 66 + Math.random() * 20;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -size * 1.4 - Math.random() * 90,
        size,
        depth,
        speedY:
          depth === 0
            ? 0.42 + Math.random() * 0.32
            : depth === 1
            ? 0.78 + Math.random() * 0.48
            : 1.15 + Math.random() * 0.58,
        swayAmp: depth === 0 ? 0.28 : depth === 1 ? 0.55 : 0.85,
        swayFreq: 0.008 + Math.random() * 0.011,
        phase: Math.random() * Math.PI * 2,
        tiltAmp: 0.14 + Math.random() * 0.14,
        tiltFreq: 0.012 + Math.random() * 0.014,
        alpha:
          depth === 0
            ? 0.76 + Math.random() * 0.16
            : depth === 1
            ? 0.88 + Math.random() * 0.12
            : 0.96 + Math.random() * 0.04,
        flipX: Math.random() > 0.5,
      };
    };

    const seedStars = () => {
      stars.length = 0;
      const count = Math.min(200, Math.max(110, Math.floor((width * height) / 7200)));
      for (let i = 0; i < count; i++) {
        const isBright = Math.random() > 0.86;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.68,
          radius: isBright ? 1.4 + Math.random() * 1.1 : 0.55 + Math.random() * 0.95,
          baseAlpha: isBright ? 0.72 : 0.3 + Math.random() * 0.45,
          twinkleSpeed: 0.0014 + Math.random() * 0.0032,
          phase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          isCross: isBright && Math.random() > 0.45,
        });
      }
    };

    const syncPhotoCount = (initial = false) => {
      const desired = PHOTO_COUNT[intensityRef.current];
      while (photos.length < desired) {
        photos.push(createPhoto(initial));
      }
      if (photos.length > desired) {
        photos.length = desired;
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
      syncPhotoCount(photos.length === 0);
    };

    resize();

    emitterRef.current = {
      emitTrail: (x: number, y: number, count = 2) => {
        if (prefersReducedMotion) return;
        for (let i = 0; i < count; i++) {
          if (sparkles.length > 260) sparkles.shift();
          sparkles.push({
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 12,
            vx: -0.45 - Math.random() * 0.75,
            vy: 0.15 + Math.random() * 0.55,
            size: 2.2 + Math.random() * 3.4,
            life: 0,
            maxLife: 38 + Math.random() * 36,
            color: SPARKLE_COLORS[Math.floor(Math.random() * 3)],
            isStar: Math.random() > 0.32,
          });
        }
      },
      emitBurst: (x: number, y: number, count = 18) => {
        if (prefersReducedMotion) return;
        for (let i = 0; i < count; i++) {
          if (sparkles.length > 260) sparkles.shift();
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const speed = 0.7 + Math.random() * 2.4;
          sparkles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.4,
            size: 2.6 + Math.random() * 4.2,
            life: 0,
            maxLife: 45 + Math.random() * 35,
            color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
            isStar: Math.random() > 0.25,
          });
        }
      },
    };

    const onPointerMove = (e: PointerEvent) => {
      if (lastPointerX !== null) {
        const dx = e.clientX - lastPointerX;
        targetWind = Math.max(-1.6, Math.min(1.6, targetWind + dx * 0.015));
      }
      lastPointerX = e.clientX;
    };

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    let tick = 0;

    const render = (now: number) => {
      tick += 1;
      syncPhotoCount(false);

      ctx.clearRect(0, 0, width, height);

      // Smooth wind decay back toward gentle winter breeze
      targetWind *= 0.975;
      currentWind += (targetWind - currentWind) * 0.04;
      const ambientBreeze = Math.sin(now * 0.00028) * 0.32 + currentWind;
      const speedMult = FALL_SPEED_MULT[intensityRef.current];

      // 1. Twinkling Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 0.85
          : 0.45 + 0.55 * Math.sin(now * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        if (s.isCross) {
          drawFourPointStar(ctx, s.x, s.y, s.radius * 2.4, s.color, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // 2. Shooting Star
      if (!prefersReducedMotion && !shootingStar && now >= nextShootingStarAt) {
        const startX = width * (0.18 + Math.random() * 0.65);
        const startY = height * (0.05 + Math.random() * 0.24);
        const goRight = startX < width * 0.5;
        shootingStar = {
          x: startX,
          y: startY,
          vx: (goRight ? 1 : -1) * (8.5 + Math.random() * 4),
          vy: 3.2 + Math.random() * 2.2,
          length: 95 + Math.random() * 65,
          life: 0,
          maxLife: 38 + Math.random() * 18,
        };
      }

      if (shootingStar) {
        shootingStar.life += 1;
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;

        const progress = shootingStar.life / shootingStar.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.88;
        const norm = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
        const tailX = shootingStar.x - (shootingStar.vx / norm) * shootingStar.length;
        const tailY = shootingStar.y - (shootingStar.vy / norm) * shootingStar.length;

        const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 250, 230, ${alpha})`);
        grad.addColorStop(0.35, `rgba(186, 222, 255, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(186, 222, 255, 0)');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(shootingStar.x, shootingStar.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 240, ${alpha})`;
        ctx.fill();
        ctx.restore();

        if (shootingStar.life >= shootingStar.maxLife) {
          shootingStar = null;
          nextShootingStarAt = now + 5200 + Math.random() * 5800;
        }
      }

      // 3. Multi-Depth Falling Cutout Photos (Background Removed)
      if (cutoutSprite) {
        for (let i = 0; i < photos.length; i++) {
          const p = photos[i];
          if (!prefersReducedMotion) {
            const sway = Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
            const depthWind = ambientBreeze * (0.45 + p.depth * 0.42);
            p.y += p.speedY * speedMult;
            p.x += sway + depthWind;

            if (p.y > height + p.size * 1.4) {
              p.y = -p.size * 1.4;
              p.x = Math.random() * width;
            }
            if (p.x > width + p.size) p.x = -p.size * 0.8;
            if (p.x < -p.size) p.x = width + p.size * 0.8;
          }

          const tilt = prefersReducedMotion
            ? 0
            : Math.sin(tick * p.tiltFreq + p.phase) * p.tiltAmp;
          const drawW = p.size * spriteAspect;
          const drawH = p.size;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(tilt);
          if (p.flipX) {
            ctx.scale(-1, 1);
          }
          ctx.globalAlpha = p.alpha;
          if (p.depth === 2) {
            ctx.shadowColor = 'rgba(253, 230, 138, 0.36)';
            ctx.shadowBlur = 10;
          }
          ctx.drawImage(cutoutSprite, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();
        }
      }

      // 4. Stardust Trail & Interactive Burst Sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const p = sparkles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.012;
        p.vx *= 0.99;

        const lifeRatio = 1 - p.life / p.maxLife;
        const alpha = Math.sin(lifeRatio * Math.PI) * 0.95;

        if (p.isStar) {
          drawFourPointStar(ctx, p.x, p.y, p.size * (0.65 + lifeRatio * 0.45), p.color, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    renderOnce = () => render(performance.now());
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      emitterRef.current = null;
    };
  }, [emitterRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}

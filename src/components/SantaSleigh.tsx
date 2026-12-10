import { useEffect, useRef } from 'react';
import type { SparkleEmitter } from './WinterSkyCanvas';

interface SantaSleighProps {
  emitterRef: React.MutableRefObject<SparkleEmitter | null>;
  summonNonce: number;
}

export function SantaSleigh({ emitterRef, summonNonce }: SantaSleighProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const flightRef = useRef<{
    active: boolean;
    startTime: number;
    duration: number;
    baseYRatio: number;
    waveAmp: number;
    direction: 1 | -1;
    nextAutoAt: number;
  }>({
    active: false,
    startTime: 0,
    duration: 12500,
    baseYRatio: 0.21,
    waveAmp: 22,
    direction: 1,
    nextAutoAt: 0,
  });

  // Trigger an immediate flyby when user clicks "산타 부르기"
  useEffect(() => {
    if (summonNonce === 0) return;
    const now = performance.now();
    const state = flightRef.current;
    state.active = true;
    state.startTime = now;
    state.duration = 11500;
    state.baseYRatio = 0.16 + Math.random() * 0.12;
    state.waveAmp = 18 + Math.random() * 14;
    state.direction = state.direction === 1 ? -1 : 1;
    state.nextAutoAt = now + state.duration + 6500;
  }, [summonNonce]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.style.opacity = '1';
      el.style.transform = 'translate3d(52vw, 18vh, 0)';
      return;
    }

    const state = flightRef.current;
    // Start Santa's very first flight 900ms after load so users see Santa & Rudolph immediately
    state.nextAutoAt = performance.now() + 900;

    let frameId = 0;
    let frameTick = 0;

    const animate = (now: number) => {
      frameTick += 1;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sleighWidth = vw < 640 ? 230 : 340;

      if (!state.active && now >= state.nextAutoAt) {
        state.active = true;
        state.startTime = now;
        state.duration = vw < 640 ? 10500 : 13200;
        state.baseYRatio = 0.15 + Math.random() * 0.13;
        state.waveAmp = 16 + Math.random() * 16;
        state.direction = 1; // Classic left-to-right flyby across moonlit sky
      }

      if (state.active) {
        const elapsed = now - state.startTime;
        const t = elapsed / state.duration;

        if (t >= 1) {
          state.active = false;
          state.nextAutoAt = now + 5500;
          el.style.opacity = '0';
        } else {
          const startX = state.direction === 1 ? -sleighWidth - 40 : vw + 40;
          const endX = state.direction === 1 ? vw + 60 : -sleighWidth - 60;
          const x = startX + (endX - startX) * t;

          const waveAngle = t * Math.PI * 3.2;
          const y = vh * state.baseYRatio + Math.sin(waveAngle) * state.waveAmp;
          const slope = Math.cos(waveAngle) * 4.5;
          const flipScale = state.direction === 1 ? 1 : -1;

          el.style.opacity = '1';
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scaleX(${flipScale}) rotate(${slope.toFixed(2)}deg)`;

          // Emit sparkling stardust trail behind the sleigh runners
          if (frameTick % 2 === 0 && emitterRef.current) {
            const trailX = state.direction === 1 ? x + 36 : x + sleighWidth - 36;
            const trailY = y + (vw < 640 ? 44 : 62);
            emitterRef.current.emitTrail(trailX, trailY, 2);
          }
        }
      } else {
        el.style.opacity = '0';
      }

      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [emitterRef]);

  return (
    <div
      ref={containerRef}
      aria-label="밤하늘을 날아가는 산타와 루돌프"
      className="pointer-events-none fixed top-0 left-0 z-25 opacity-0 will-change-transform"
    >
      <svg
        viewBox="0 0 380 115"
        className="h-auto w-[230px] drop-shadow-[0_6px_16px_rgba(3,8,22,0.55)] sm:w-[340px]"
      >
        <defs>
          <radialGradient id="rudolphNoseHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF3B3B" stopOpacity="1" />
            <stop offset="35%" stopColor="#EF4444" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sleighRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#88131D" />
          </linearGradient>
          <linearGradient id="reindeerCoat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9A663F" />
            <stop offset="100%" stopColor="#5E3A21" />
          </linearGradient>
        </defs>

        {/* Golden Reins connecting Sleigh to all three Reindeer */}
        <path
          d="M112 58 Q165 68 205 56 Q252 63 292 50 Q315 53 334 45"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="1.5"
          opacity="0.82"
        />
        <path
          d="M115 66 Q168 74 210 62 Q256 68 296 56"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.1"
          opacity="0.65"
        />

        {/* Santa's Ornate Sleigh + Gift Sack + Santa Claus */}
        <g transform="translate(8, 22)">
          {/* Toy Sack & Gift Tops behind Santa */}
          <ellipse cx="42" cy="36" rx="18" ry="15" fill="#7C2D12" />
          <rect x="28" y="18" width="12" height="12" rx="1.5" fill="#059669" transform="rotate(-12 34 24)" />
          <rect x="33" y="18" width="2.5" height="12" fill="#FDE68A" transform="rotate(-12 34 24)" />
          <rect x="40" y="16" width="11" height="11" rx="1.5" fill="#2563EB" transform="rotate(10 45 21)" />
          <rect x="44" y="16" width="2.5" height="11" fill="#F8FAFC" transform="rotate(10 45 21)" />

          {/* Santa Claus */}
          {/* Body */}
          <path d="M58 46 Q62 24 76 26 Q86 28 84 48 Z" fill="#DC2626" />
          {/* White fur trim */}
          <path d="M58 44 Q72 47 85 44" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Raised Waving Arm */}
          <path d="M76 31 L92 18" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="93" cy="17" r="3.4" fill="#F8FAFC" />
          {/* Head & Beard */}
          <circle cx="74" cy="19" r="7.5" fill="#FDE1C6" />
          <path d="M68 22 Q76 34 83 22 Q79 25 74 24 Q70 25 68 22 Z" fill="#FFFFFF" />
          {/* Santa Hat */}
          <path d="M65 16 Q73 3 82 14 L62 12 Z" fill="#DC2626" />
          <rect x="65" y="13" width="17" height="3.8" rx="1.9" fill="#FFFFFF" />
          <circle cx="60" cy="12" r="3" fill="#FFFFFF" />

          {/* Sleigh Body */}
          <path
            d="M18 32 Q22 64 56 64 L96 64 Q108 64 114 48 Q106 46 100 50 L86 50 Q80 42 54 44 Q32 44 26 28 Q21 26 18 32 Z"
            fill="url(#sleighRed)"
            stroke="#FBBF24"
            strokeWidth="1.8"
          />
          {/* Decorative Gold Scroll */}
          <path
            d="M34 52 Q56 58 88 56"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Curved Golden Runners */}
          <path
            d="M12 72 Q26 78 46 76 L108 76 Q124 76 128 60 Q124 66 114 68"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line x1="40" y1="64" x2="36" y2="75" stroke="#FBBF24" strokeWidth="2.4" />
          <line x1="88" y1="64" x2="88" y2="75" stroke="#FBBF24" strokeWidth="2.4" />
        </g>

        {/* Back Reindeer (Dasher) */}
        <g transform="translate(158, 36)">
          <g className="animate-reindeer-3">
            {/* Legs */}
            <path d="M16 32 L6 46 M22 33 L18 47 M36 32 L46 44 M40 30 L52 38" stroke="#5E3A21" strokeWidth="3.2" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="28" cy="26" rx="17" ry="8.5" fill="url(#reindeerCoat)" />
            {/* Tail */}
            <path d="M11 23 Q6 20 8 27" fill="#E7D7C1" />
            {/* Neck & Head */}
            <path d="M39 23 L48 11 L57 12 Q60 15 55 18 L46 19 L44 27 Z" fill="url(#reindeerCoat)" />
            {/* Red Harness Collar */}
            <path d="M37 21 L44 27" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
            <circle cx="42" cy="26" r="2" fill="#FDE047" />
            {/* Antlers */}
            <path d="M47 11 L43 2 M45 6 L40 5 M49 11 L51 3 M50 7 L54 5" stroke="#D6B588" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </g>

        {/* Middle Reindeer (Dancer) */}
        <g transform="translate(226, 29)">
          <g className="animate-reindeer-2">
            <path d="M16 32 L5 45 M22 33 L16 47 M36 32 L47 43 M40 30 L53 36" stroke="#5E3A21" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="28" cy="26" rx="17" ry="8.5" fill="url(#reindeerCoat)" />
            <path d="M11 23 Q6 20 8 27" fill="#E7D7C1" />
            <path d="M39 23 L48 11 L57 12 Q60 15 55 18 L46 19 L44 27 Z" fill="url(#reindeerCoat)" />
            <path d="M37 21 L44 27" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
            <circle cx="42" cy="26" r="2" fill="#FDE047" />
            <path d="M47 11 L43 2 M45 6 L40 5 M49 11 L51 3 M50 7 L54 5" stroke="#D6B588" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </g>

        {/* Lead Reindeer: RUDOLPH with Glowing Red Nose! */}
        <g transform="translate(294, 22)">
          <g className="animate-reindeer-1">
            {/* Legs */}
            <path d="M16 33 L4 46 M22 34 L16 48 M37 33 L49 44 M41 30 L55 36" stroke="#5E3A21" strokeWidth="3.3" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="29" cy="26" rx="18" ry="9" fill="url(#reindeerCoat)" />
            {/* Tail */}
            <path d="M11 23 Q6 20 8 27" fill="#F5E6D3" />
            {/* Fluttering Festive Red Scarf */}
            <path d="M38 22 Q29 19 22 23" stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            {/* Neck & Head */}
            <path d="M40 23 L50 10 L60 11 Q63 14 58 18 L48 19 L45 28 Z" fill="url(#reindeerCoat)" />
            {/* Harness & Jingle Bell */}
            <path d="M38 20 L46 27" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="44" cy="26" r="2.2" fill="#FDE047" />
            {/* Majestic Antlers */}
            <path d="M48 10 L44 0 M46 5 L40 4 M51 10 L54 1 M52 6 L57 4" stroke="#E5C89B" strokeWidth="1.7" strokeLinecap="round" />
            {/* Rudolph's Iconic Glowing Red Nose */}
            <g className="animate-rudolph-nose">
              <circle cx="62" cy="13.5" r="14" fill="url(#rudolphNoseHalo)" />
              <circle cx="62" cy="13.5" r="3.4" fill="#EF4444" />
              <circle cx="61.2" cy="12.6" r="1.1" fill="#FFE4E6" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

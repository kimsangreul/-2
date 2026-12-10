import { useState } from 'react';

export type TreeLightMode = 'warm' | 'festive' | 'starlight';

interface ChristmasTreeProps {
  lightMode: TreeLightMode;
  onTreeSparkle: (clientX: number, clientY: number) => void;
}

interface BulbSpec {
  x: number;
  y: number;
  delay: number;
  duration: number;
  warmColor: string;
  festiveColor: string;
  starColor: string;
}

const FAIRY_BULBS: BulbSpec[] = [
  // Tier 1 (Top)
  { x: 150, y: 88, delay: 0.1, duration: 2.1, warmColor: '#FDE68A', festiveColor: '#F87171', starColor: '#FFFBEB' },
  { x: 136, y: 112, delay: 0.6, duration: 2.4, warmColor: '#FBBF24', festiveColor: '#FBBF24', starColor: '#E0F2FE' },
  { x: 164, y: 114, delay: 1.1, duration: 1.9, warmColor: '#FEF3C7', festiveColor: '#34D399', starColor: '#FDE68A' },

  // Tier 2
  { x: 122, y: 146, delay: 0.3, duration: 2.3, warmColor: '#FBBF24', festiveColor: '#60A5FA', starColor: '#FFFBEB' },
  { x: 146, y: 152, delay: 1.4, duration: 2.0, warmColor: '#FEF3C7', festiveColor: '#F87171', starColor: '#BAE6FD' },
  { x: 174, y: 148, delay: 0.8, duration: 2.6, warmColor: '#F59E0B', festiveColor: '#FBBF24', starColor: '#FFFBEB' },
  { x: 110, y: 174, delay: 1.7, duration: 2.2, warmColor: '#FDE68A', festiveColor: '#34D399', starColor: '#E0F2FE' },
  { x: 188, y: 174, delay: 0.4, duration: 1.8, warmColor: '#FBBF24', festiveColor: '#F472B6', starColor: '#FDE68A' },

  // Tier 3
  { x: 98, y: 204, delay: 0.9, duration: 2.5, warmColor: '#FEF3C7', festiveColor: '#F87171', starColor: '#FFFBEB' },
  { x: 126, y: 212, delay: 0.2, duration: 2.1, warmColor: '#F59E0B', festiveColor: '#FBBF24', starColor: '#BAE6FD' },
  { x: 154, y: 208, delay: 1.3, duration: 2.4, warmColor: '#FDE68A', festiveColor: '#60A5FA', starColor: '#FFFBEB' },
  { x: 182, y: 214, delay: 0.5, duration: 1.9, warmColor: '#FBBF24', festiveColor: '#34D399', starColor: '#FDE68A' },
  { x: 204, y: 206, delay: 1.6, duration: 2.2, warmColor: '#FEF3C7', festiveColor: '#F87171', starColor: '#E0F2FE' },

  // Tier 4
  { x: 82, y: 256, delay: 0.4, duration: 2.2, warmColor: '#FBBF24', festiveColor: '#34D399', starColor: '#FFFBEB' },
  { x: 112, y: 266, delay: 1.2, duration: 2.5, warmColor: '#FDE68A', festiveColor: '#F87171', starColor: '#FDE68A' },
  { x: 142, y: 262, delay: 0.7, duration: 1.8, warmColor: '#FEF3C7', festiveColor: '#FBBF24', starColor: '#BAE6FD' },
  { x: 172, y: 268, delay: 1.8, duration: 2.3, warmColor: '#F59E0B', festiveColor: '#60A5FA', starColor: '#FFFBEB' },
  { x: 200, y: 260, delay: 0.3, duration: 2.0, warmColor: '#FDE68A', festiveColor: '#F472B6', starColor: '#E0F2FE' },
  { x: 222, y: 254, delay: 1.0, duration: 2.4, warmColor: '#FBBF24', festiveColor: '#F87171', starColor: '#FFFBEB' },

  // Tier 5 (Bottom)
  { x: 64, y: 314, delay: 1.5, duration: 2.1, warmColor: '#FEF3C7', festiveColor: '#FBBF24', starColor: '#BAE6FD' },
  { x: 96, y: 324, delay: 0.2, duration: 2.5, warmColor: '#FBBF24', festiveColor: '#60A5FA', starColor: '#FFFBEB' },
  { x: 128, y: 318, delay: 0.9, duration: 1.9, warmColor: '#F59E0B', festiveColor: '#F87171', starColor: '#FDE68A' },
  { x: 162, y: 326, delay: 1.4, duration: 2.2, warmColor: '#FDE68A', festiveColor: '#34D399', starColor: '#FFFBEB' },
  { x: 194, y: 320, delay: 0.6, duration: 2.4, warmColor: '#FEF3C7', festiveColor: '#FBBF24', starColor: '#E0F2FE' },
  { x: 226, y: 316, delay: 1.1, duration: 2.0, warmColor: '#FBBF24', festiveColor: '#F472B6', starColor: '#FFFBEB' },
  { x: 242, y: 306, delay: 0.3, duration: 2.3, warmColor: '#FDE68A', festiveColor: '#F87171', starColor: '#BAE6FD' },
];

const ORNAMENTS = [
  { x: 150, y: 124, r: 5.5, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 132, y: 170, r: 6.2, fill: '#EAB308', highlight: '#FEF08A' },
  { x: 168, y: 168, r: 5.8, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 112, y: 226, r: 6.5, fill: '#E2E8F0', highlight: '#FFFFFF' },
  { x: 150, y: 230, r: 7.0, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 192, y: 228, r: 6.4, fill: '#EAB308', highlight: '#FEF08A' },
  { x: 92, y: 286, r: 7.2, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 132, y: 290, r: 6.8, fill: '#2563EB', highlight: '#93C5FD' },
  { x: 174, y: 288, r: 7.4, fill: '#EAB308', highlight: '#FEF08A' },
  { x: 214, y: 284, r: 6.6, fill: '#E2E8F0', highlight: '#FFFFFF' },
  { x: 112, y: 336, r: 7.0, fill: '#EAB308', highlight: '#FEF08A' },
  { x: 186, y: 338, r: 7.2, fill: '#DC2626', highlight: '#FCA5A5' },
];

export function ChristmasTree({ lightMode, onTreeSparkle }: ChristmasTreeProps) {
  const [pulseBoost, setPulseBoost] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setPulseBoost(true);
    onTreeSparkle(e.clientX, e.clientY);
    window.setTimeout(() => setPulseBoost(false), 700);
  };

  const getBulbColor = (bulb: BulbSpec) => {
    if (lightMode === 'festive') return bulb.festiveColor;
    if (lightMode === 'starlight') return bulb.starColor;
    return bulb.warmColor;
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="반짝이는 크리스마스 트리 — 클릭하면 별빛이 반짝입니다"
      title="트리를 클릭해 반짝이는 별빛을 만들어 보세요"
      className="group fixed right-[3%] bottom-[4.5%] z-20 cursor-pointer border-0 bg-transparent p-0 transition-transform duration-300 ease-out hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:right-[7%] sm:bottom-[4%] lg:right-[9%]"
    >
      <svg
        viewBox="0 0 300 410"
        className={`h-[36vh] min-h-[240px] max-h-[430px] w-auto transition-[filter] duration-500 sm:h-[44vh] lg:h-[52vh] ${
          pulseBoost
            ? 'drop-shadow-[0_0_32px_rgba(253,224,71,0.52)]'
            : 'drop-shadow-[0_14px_26px_rgba(3,8,22,0.55)]'
        }`}
      >
        <defs>
          <radialGradient id="treeAmbientGlow" cx="50%" cy="52%" r="50%">
            <stop
              offset="0%"
              stopColor={lightMode === 'starlight' ? '#BAE6FD' : '#FDE68A'}
              stopOpacity={pulseBoost ? '0.42' : '0.24'}
            />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="pineTierDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B5943" />
            <stop offset="55%" stopColor="#0F3B2C" />
            <stop offset="100%" stopColor="#08241B" />
          </linearGradient>

          <linearGradient id="pineTierLight" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#246E53" />
            <stop offset="55%" stopColor="#134836" />
            <stop offset="100%" stopColor="#0A2B20" />
          </linearGradient>

          <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
            <stop offset="38%" stopColor="#FBBF24" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3E2418" />
            <stop offset="50%" stopColor="#5C3724" />
            <stop offset="100%" stopColor="#2B180F" />
          </linearGradient>

          <filter id="bulbGlow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="3.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft Ambient Light Aura Behind Tree */}
        <ellipse cx="150" cy="220" rx="135" ry="155" fill="url(#treeAmbientGlow)" />

        {/* Soft Snow Shadow Beneath Tree */}
        <ellipse cx="150" cy="378" rx="92" ry="16" fill="#6D90B8" opacity="0.4" />

        {/* Wooden Trunk */}
        <rect x="135" y="334" width="30" height="44" rx="4" fill="url(#trunkGrad)" />

        {/* Tier 5 (Bottom Bough) */}
        <path
          d="M150 244 C112 282 72 314 38 344 Q64 352 88 342 Q118 358 150 348 Q182 358 212 342 Q236 352 262 344 C228 314 188 282 150 244 Z"
          fill="url(#pineTierDark)"
        />
        {/* Snow Frost Tips Tier 5 */}
        <path
          d="M42 342 Q62 349 84 340 M216 340 Q238 349 258 342 M116 350 Q150 356 184 350"
          fill="none"
          stroke="#EAF4FF"
          strokeWidth="4.2"
          strokeLinecap="round"
          opacity="0.82"
        />

        {/* Tier 4 */}
        <path
          d="M150 194 C118 228 84 260 56 290 Q82 298 106 289 Q128 302 150 294 Q172 302 194 289 Q218 298 244 290 C216 260 182 228 150 194 Z"
          fill="url(#pineTierLight)"
        />
        <path
          d="M60 288 Q80 294 102 287 M198 287 Q220 294 240 288"
          fill="none"
          stroke="#EAF4FF"
          strokeWidth="3.8"
          strokeLinecap="round"
          opacity="0.82"
        />

        {/* Tier 3 */}
        <path
          d="M150 144 C122 174 96 204 74 232 Q98 240 120 232 Q135 243 150 236 Q165 243 180 232 Q202 240 226 232 C204 204 178 174 150 144 Z"
          fill="url(#pineTierDark)"
        />
        <path
          d="M78 230 Q98 236 116 230 M184 230 Q202 236 222 230"
          fill="none"
          stroke="#EAF4FF"
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Tier 2 */}
        <path
          d="M150 100 C128 126 108 152 92 178 Q112 185 130 178 Q140 186 150 181 Q160 186 170 178 Q188 185 208 178 C192 152 172 126 150 100 Z"
          fill="url(#pineTierLight)"
        />
        <path
          d="M96 176 Q112 182 127 177 M173 177 Q188 182 204 176"
          fill="none"
          stroke="#EAF4FF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.86"
        />

        {/* Tier 1 (Crown) */}
        <path
          d="M150 56 C135 79 122 102 112 124 Q131 132 150 126 Q169 132 188 124 C178 102 165 79 150 56 Z"
          fill="url(#pineTierDark)"
        />
        <path
          d="M116 123 Q133 128 150 124 Q167 128 184 123"
          fill="none"
          stroke="#EAF4FF"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.88"
        />

        {/* Sweeping Golden Tinsel Garlands */}
        <g fill="none" stroke="#F6C453" strokeLinecap="round" opacity="0.72">
          <path d="M120 118 Q150 134 182 112" strokeWidth="2.2" />
          <path d="M100 172 Q150 194 202 162" strokeWidth="2.4" />
          <path d="M84 224 Q150 250 218 214" strokeWidth="2.6" />
          <path d="M68 282 Q150 310 234 270" strokeWidth="2.8" />
          <path d="M52 334 Q150 358 248 324" strokeWidth="2.8" />
        </g>

        {/* Glossy Glass Ornaments */}
        {ORNAMENTS.map((orb, idx) => (
          <g key={idx}>
            <circle cx={orb.x} cy={orb.y} r={orb.r} fill={orb.fill} />
            <circle
              cx={orb.x - orb.r * 0.32}
              cy={orb.y - orb.r * 0.32}
              r={orb.r * 0.28}
              fill={orb.highlight}
              opacity="0.9"
            />
            <rect
              x={orb.x - 1.5}
              y={orb.y - orb.r - 2}
              width="3"
              height="2.2"
              rx="0.5"
              fill="#FDE68A"
            />
          </g>
        ))}

        {/* Twinkling Fairy Lights */}
        <g filter="url(#bulbGlow)">
          {FAIRY_BULBS.map((bulb, idx) => {
            const color = getBulbColor(bulb);
            const modeClass =
              lightMode === 'festive'
                ? 'fairy-bulb-vivid'
                : lightMode === 'starlight'
                ? 'fairy-bulb-starlight'
                : 'fairy-bulb-soft';
            const phaseClass = `bulb-phase-${idx % 6}`;
            return (
              <g key={idx} className={`${modeClass} ${phaseClass}`}>
                <circle cx={bulb.x} cy={bulb.y} r="6.2" fill={color} opacity="0.34" />
                <circle cx={bulb.x} cy={bulb.y} r="3.1" fill={color} />
                <circle cx={bulb.x} cy={bulb.y} r="1.3" fill="#FFFFFF" opacity="0.92" />
              </g>
            );
          })}
        </g>

        {/* Radiant Star Topper */}
        <g className="animate-star-topper">
          <circle cx="150" cy="48" r="32" fill="url(#starHalo)" />
          <polygon
            points="150,24 156,40 173,41 160,51 164,67 150,58 136,67 140,51 127,41 144,40"
            fill="#FDE047"
            stroke="#FFFBEB"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="150" cy="47" r="4.5" fill="#FFFFFF" opacity="0.9" />
        </g>

        {/* Wrapped Christmas Gift Boxes under the Tree */}
        {/* Gift 1 (Crimson with Gold Ribbon) */}
        <g transform="translate(86, 352)">
          <rect x="0" y="6" width="32" height="24" rx="2.5" fill="#B91C1C" />
          <rect x="-2" y="2" width="36" height="7" rx="2" fill="#DC2626" />
          <rect x="13" y="2" width="6" height="28" fill="#FBBF24" />
          <path d="M16 2 C11 -5 5 -1 12 3 M16 2 C21 -5 27 -1 20 3" fill="none" stroke="#FDE047" strokeWidth="2.2" />
        </g>

        {/* Gift 2 (Royal Blue with Silver Ribbon) */}
        <g transform="translate(178, 348)">
          <rect x="0" y="7" width="36" height="27" rx="2.5" fill="#1D4ED8" />
          <rect x="-2" y="3" width="40" height="7" rx="2" fill="#2563EB" />
          <rect x="15" y="3" width="6" height="31" fill="#E2E8F0" />
          <path d="M18 3 C12 -4 6 0 14 4 M18 3 C24 -4 30 0 22 4" fill="none" stroke="#F8FAFC" strokeWidth="2.2" />
        </g>

        {/* Gift 3 (Emerald Small Box) */}
        <g transform="translate(124, 360)">
          <rect x="0" y="5" width="24" height="19" rx="2" fill="#047857" />
          <rect x="-1.5" y="2" width="27" height="5.5" rx="1.5" fill="#059669" />
          <rect x="9.5" y="2" width="5" height="22" fill="#FDE68A" />
        </g>

        {/* Gift 4 (Champagne Gold Box) */}
        <g transform="translate(154, 362)">
          <rect x="0" y="4" width="22" height="17" rx="2" fill="#D97706" />
          <rect x="-1" y="1" width="24" height="5" rx="1.5" fill="#F59E0B" />
          <rect x="8.5" y="1" width="4.5" height="20" fill="#B91C1C" />
        </g>
      </svg>
    </button>
  );
}

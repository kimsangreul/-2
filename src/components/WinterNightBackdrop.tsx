export function WinterNightBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Deep midnight winter sky */}
      <div className="winter-sky-bg absolute inset-0" />

      {/* Soft Aurora Borealis Ribbons */}
      <div className="animate-aurora aurora-ribbon-primary absolute -top-24 left-[8%] h-[46vh] w-[84vw] rounded-full blur-3xl" />
      <div className="animate-aurora-delayed aurora-ribbon-secondary absolute -top-16 right-[4%] h-[38vh] w-[62vw] rounded-full blur-3xl" />

      {/* Luminous Winter Full Moon (Upper Left) */}
      <div className="absolute top-[7%] left-[8%] sm:top-[8%] sm:left-[12%]">
        <div className="animate-moon-halo moon-halo-glow absolute -inset-16 rounded-full blur-2xl" />
        <svg
          width="112"
          height="112"
          viewBox="0 0 112 112"
          className="relative h-20 w-20 sm:h-28 sm:w-28"
        >
          <defs>
            <radialGradient id="moonSurface" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="58%" stopColor="#F6ECCB" />
              <stop offset="100%" stopColor="#D7C99E" />
            </radialGradient>
          </defs>
          <circle cx="56" cy="56" r="44" fill="url(#moonSurface)" />
          {/* Subtle lunar craters */}
          <circle cx="42" cy="44" r="7" fill="#C9BA8C" opacity="0.28" />
          <circle cx="67" cy="64" r="9.5" fill="#C9BA8C" opacity="0.22" />
          <circle cx="62" cy="39" r="4.5" fill="#C9BA8C" opacity="0.24" />
          <circle cx="45" cy="70" r="5" fill="#C9BA8C" opacity="0.2" />
          <circle cx="76" cy="49" r="3.5" fill="#C9BA8C" opacity="0.18" />
        </svg>
      </div>

      {/* Multi-layered Snowy Alpine Hills, Pine Silhouettes & Cozy Valley Village */}
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 z-10 h-[52vh] min-h-[300px] w-full sm:h-[56vh]"
      >
        <defs>
          <linearGradient id="farMountain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B355C" />
            <stop offset="100%" stopColor="#0E203D" />
          </linearGradient>
          <linearGradient id="midHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#264770" />
            <stop offset="50%" stopColor="#173052" />
            <stop offset="100%" stopColor="#0D1E38" />
          </linearGradient>
          <linearGradient id="snowSlopeLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6F1FC" />
            <stop offset="45%" stopColor="#BFD7EE" />
            <stop offset="100%" stopColor="#8AAAD0" />
          </linearGradient>
          <linearGradient id="snowSlopeFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5FAFF" />
            <stop offset="40%" stopColor="#DCEBFA" />
            <stop offset="100%" stopColor="#A9C6E4" />
          </linearGradient>
          <radialGradient id="windowGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4BD" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lanternHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Far Alpine Mountain Range */}
        <path
          d="M0 320 L140 210 L265 268 L410 175 L560 262 L720 198 L890 278 L1045 182 L1215 264 L1340 196 L1440 245 L1440 460 L0 460 Z"
          fill="url(#farMountain)"
          opacity="0.82"
        />
        {/* Moonlit Mountain Snow Caps */}
        <path
          d="M410 175 L452 204 L424 198 L410 212 L392 197 L368 206 Z"
          fill="#CFE2F5"
          opacity="0.34"
        />
        <path
          d="M1045 182 L1085 212 L1058 205 L1045 218 L1026 204 L1004 210 Z"
          fill="#CFE2F5"
          opacity="0.3"
        />
        <path
          d="M140 210 L175 236 L151 230 L140 241 L126 229 L105 236 Z"
          fill="#CFE2F5"
          opacity="0.32"
        />

        {/* Mid-ground Rolling Hill */}
        <path
          d="M0 315 Q260 250 540 305 T1120 292 Q1300 272 1440 308 L1440 460 L0 460 Z"
          fill="url(#midHill)"
        />

        {/* Distant Pine Forest Silhouettes */}
        <g fill="#0E233F" opacity="0.92">
          {[42, 82, 118, 165, 290, 326, 480, 520, 558, 610, 810, 848, 888, 932, 1345, 1388].map(
            (x, idx) => {
              const h = 38 + (idx % 4) * 12;
              const y = 294 + Math.sin(x * 0.008) * 14;
              return (
                <path
                  key={x}
                  d={`M${x} ${y - h} L${x - h * 0.34} ${y} L${x + h * 0.34} ${y} Z`}
                />
              );
            }
          )}
        </g>

        {/* Snow-covered Left/Mid Hill */}
        <path
          d="M0 336 Q290 278 620 342 T1440 330 L1440 460 L0 460 Z"
          fill="url(#snowSlopeLeft)"
        />

        {/* Cozy Winter Village Cottages nestled on the Left-Mid Slope */}
        <g transform="translate(175, 266)">
          {/* Chimney smoke puffs */}
          <circle cx="52" cy="4" r="5" fill="#DCEBFF" className="animate-smoke-1" />
          <circle cx="54" cy="2" r="6" fill="#DCEBFF" className="animate-smoke-2" />
          <circle cx="50" cy="5" r="4.5" fill="#DCEBFF" className="animate-smoke-3" />

          {/* Cottage 1 (Main Cabin) */}
          <rect x="46" y="10" width="10" height="22" fill="#3B2B2B" />
          <rect x="10" y="34" width="66" height="40" rx="1.5" fill="#2A1F2D" />
          {/* Roof */}
          <polygon points="3,36 43,8 83,36" fill="#1D2B44" />
          <path
            d="M2 36 Q43 6 84 36 Q78 39 71 34 L43 14 L15 34 Q8 39 2 36 Z"
            fill="#F1F7FE"
          />
          {/* Warm Windows & Glow */}
          <circle cx="28" cy="53" r="20" fill="url(#windowGlow)" className="animate-window-warmth" />
          <circle cx="58" cy="53" r="20" fill="url(#windowGlow)" className="animate-window-warmth" />
          <rect x="21" y="45" width="14" height="15" rx="1" fill="#FDE047" />
          <line x1="28" y1="45" x2="28" y2="60" stroke="#78350F" strokeWidth="1.2" />
          <line x1="21" y1="52.5" x2="35" y2="52.5" stroke="#78350F" strokeWidth="1.2" />

          <rect x="51" y="45" width="14" height="15" rx="1" fill="#FDE047" />
          <line x1="58" y1="45" x2="58" y2="60" stroke="#78350F" strokeWidth="1.2" />
          <line x1="51" y1="52.5" x2="65" y2="52.5" stroke="#78350F" strokeWidth="1.2" />
          {/* Attic Window */}
          <circle cx="43" cy="26" r="4.5" fill="#FEF08A" />
        </g>

        {/* Cottage 2 (Smaller Neighbor Cottage) */}
        <g transform="translate(278, 282)">
          <rect x="34" y="8" width="7" height="16" fill="#3B2B2B" />
          <rect x="8" y="26" width="46" height="30" rx="1" fill="#242031" />
          <polygon points="2,28 31,7 60,28" fill="#1B2A42" />
          <path
            d="M1 28 Q31 5 61 28 Q56 30 51 26 L31 12 L11 26 Q6 30 1 28 Z"
            fill="#EDF5FD"
          />
          <circle cx="31" cy="40" r="16" fill="url(#windowGlow)" className="animate-window-warmth" />
          <rect x="25" y="34" width="12" height="12" rx="1" fill="#FDE047" />
          <line x1="31" y1="34" x2="31" y2="46" stroke="#78350F" strokeWidth="1.1" />
          <line x1="25" y1="40" x2="37" y2="40" stroke="#78350F" strokeWidth="1.1" />
        </g>

        {/* Snow-Dusted Pine Trees near the Village */}
        <g transform="translate(128, 272)">
          <rect x="17" y="54" width="6" height="14" fill="#2C1D18" />
          <polygon points="20,4 3,34 37,34" fill="#12392F" />
          <polygon points="20,18 0,56 40,56" fill="#0E2E26" />
          <path d="M20 4 L12 18 Q20 22 28 18 Z" fill="#E8F4FF" opacity="0.88" />
          <path d="M8 34 Q20 40 32 34 L27 26 Q20 31 13 26 Z" fill="#E8F4FF" opacity="0.72" />
        </g>
        <g transform="translate(362, 286)">
          <rect x="13" y="42" width="5" height="11" fill="#2C1D18" />
          <polygon points="15.5,4 2,28 29,28" fill="#133D32" />
          <polygon points="15.5,16 0,44 31,44" fill="#0F3027" />
          <path d="M15.5 4 L9 15 Q15.5 19 22 15 Z" fill="#E8F4FF" opacity="0.86" />
        </g>

        {/* Foreground Rolling Snowbank */}
        <path
          d="M0 375 Q360 328 740 376 T1440 342 L1440 460 L0 460 Z"
          fill="url(#snowSlopeFront)"
        />
        {/* Subtle Snow Drift Highlight */}
        <path
          d="M0 377 Q360 330 740 378 T1440 344 L1440 356 Q1100 392 740 390 T0 390 Z"
          fill="#FFFFFF"
          opacity="0.52"
        />

        {/* Warm Vintage Street Lantern on Foreground Left Snowbank */}
        <g transform="translate(88, 286)">
          {/* Snow light pool */}
          <ellipse cx="18" cy="96" rx="46" ry="12" fill="url(#lanternHalo)" opacity="0.65" />
          {/* Post */}
          <rect x="16" y="28" width="4" height="68" fill="#1E293B" />
          <rect x="11" y="92" width="14" height="5" rx="2" fill="#1E293B" />
          {/* Lantern Head */}
          <circle cx="18" cy="20" r="34" fill="url(#lanternHalo)" className="animate-window-warmth" />
          <polygon points="10,12 26,12 23,28 13,28" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.5" />
          <polygon points="8,12 18,4 28,12" fill="#1E293B" />
          <path d="M11 9 Q18 3 25 9" fill="none" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

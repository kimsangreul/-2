import { useEffect, useRef, useState } from 'react';
import { Smile, Sparkles, Volume2, VolumeX, Compass } from 'lucide-react';
import { WinterNightBackdrop } from './components/WinterNightBackdrop';
import {
  WinterSkyCanvas,
  type SnowIntensity,
  type SparkleEmitter,
} from './components/WinterSkyCanvas';
import { ChristmasTree, type TreeLightMode } from './components/ChristmasTree';
import { SantaSleigh } from './components/SantaSleigh';
import { musicBox } from './utils/musicBoxAudio';

const SNOW_ORDER: SnowIntensity[] = ['gentle', 'medium', 'heavy'];
const SNOW_LABEL: Record<SnowIntensity, string> = {
  gentle: '잔잔하게',
  medium: '가득 내리기',
  heavy: '와르르 내리기',
};

const LIGHT_ORDER: TreeLightMode[] = ['warm', 'festive', 'starlight'];
const LIGHT_LABEL: Record<TreeLightMode, string> = {
  warm: '따뜻한 조명',
  festive: '화려한 조명',
  starlight: '별빛 조명',
};

export default function App() {
  const [snowIntensity, setSnowIntensity] = useState<SnowIntensity>('medium');
  const [lightMode, setLightMode] = useState<TreeLightMode>('warm');
  const [summonNonce, setSummonNonce] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  const emitterRef = useRef<SparkleEmitter | null>(null);

  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const handleCycleSnow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSnowIntensity((prev) => {
      const idx = SNOW_ORDER.indexOf(prev);
      return SNOW_ORDER[(idx + 1) % SNOW_ORDER.length];
    });
  };

  const handleCycleLight = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setLightMode((prev) => {
      const idx = LIGHT_ORDER.indexOf(prev);
      return LIGHT_ORDER[(idx + 1) % LIGHT_ORDER.length];
    });
  };

  const handleSummonSanta = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSummonNonce((n) => n + 1);
    musicBox.playSparkleFlourish();
  };

  const handleToggleSound = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSoundOn((prev) => {
      const next = !prev;
      if (next) {
        musicBox.start();
      } else {
        musicBox.stop();
      }
      return next;
    });
  };

  const handleTreeSparkle = (clientX: number, clientY: number) => {
    emitterRef.current?.emitBurst(clientX, clientY, 24);
    musicBox.playSparkleFlourish();
  };

  const handleStageClick = (e: React.MouseEvent<HTMLElement>) => {
    emitterRef.current?.emitBurst(e.clientX, e.clientY, 16);
  };

  return (
    <main
      onClick={handleStageClick}
      className="relative h-screen w-screen overflow-hidden select-none"
    >
      {/* Layer 1: Midnight Winter Sky, Aurora, Full Moon, Snowy Alpine Hills & Cozy Village */}
      <WinterNightBackdrop />

      {/* Layer 2: Sparkling Christmas Tree with Twinkling Fairy Lights & Presents */}
      <ChristmasTree lightMode={lightMode} onTreeSparkle={handleTreeSparkle} />

      {/* Layer 3: Santa Claus Sleigh & Rudolph Gliding Across the Winter Sky */}
      <SantaSleigh emitterRef={emitterRef} summonNonce={summonNonce} />

      {/* Layer 4: Multi-Depth Snowfall, Twinkling Starfield, Shooting Stars & Stardust Trail */}
      <WinterSkyCanvas snowIntensity={snowIntensity} emitterRef={emitterRef} />

      {/* Layer 5: Centered "Merry Christmas" Focal Centerpiece */}
      <section
        aria-label="크리스마스 인사말"
        className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center px-6 pb-16 text-center sm:pb-12"
      >
        <div className="greeting-scrim relative flex max-w-3xl flex-col items-center rounded-full px-8 py-6">
          <h1 className="greeting-title animate-greeting-shimmer bg-gradient-to-b from-[#FFFDF7] via-[#FDEAB8] to-[#E9B95B] bg-clip-text font-semibold tracking-tight text-transparent">
            Merry Christmas
          </h1>

          {/* Fine Golden Hairline Divider with Star */}
          <div className="my-4 flex items-center gap-3.5" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-amber-200/75 sm:w-20" />
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-amber-200">
              <path
                d="M7 0 Q7 7 14 7 Q7 7 7 14 Q7 7 0 7 Q7 7 7 0 Z"
                fill="currentColor"
              />
            </svg>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-amber-200/75 sm:w-20" />
          </div>

          <p className="text-sm font-normal tracking-[0.04em] text-slate-100/90 drop-shadow-[0_2px_10px_rgba(3,8,22,0.9)] sm:text-base">
            반짝이는 겨울밤, 따뜻하고 행복한 크리스마스 되세요
          </p>
        </div>
      </section>

      {/* Layer 6: Compact Interactive Control Dock */}
      <nav
        aria-label="애니메이션 제어"
        onClick={(e) => e.stopPropagation()}
        className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:bottom-6"
      >
        <div className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-slate-200/15 bg-[#061226]/80 p-1.5 shadow-[0_12px_36px_rgba(2,6,18,0.65)] backdrop-blur-md sm:gap-1.5">
          <button
            type="button"
            onClick={handleCycleSnow}
            className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <Smile className="h-4 w-4 text-amber-200 shrink-0" aria-hidden="true" />
            <span>{SNOW_LABEL[snowIntensity]}</span>
          </button>

          <span className="h-5 w-px bg-slate-200/15 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={handleCycleLight}
            className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>{LIGHT_LABEL[lightMode]}</span>
          </button>

          <span className="h-5 w-px bg-slate-200/15 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={handleSummonSanta}
            className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-amber-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-amber-400/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <Compass className="h-4 w-4 text-rose-300 shrink-0" aria-hidden="true" />
            <span>산타 부르기</span>
          </button>

          <span className="h-5 w-px bg-slate-200/15 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            className={`flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:gap-2 sm:px-3.5 sm:text-sm ${
              soundOn
                ? 'bg-amber-400/20 text-amber-200 hover:bg-amber-400/30'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
            )}
            <span>{soundOn ? '캐롤 끄기' : '캐롤 켜기'}</span>
          </button>
        </div>
      </nav>
    </main>
  );
}

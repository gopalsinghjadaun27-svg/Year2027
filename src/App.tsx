import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SkyCanvas, type SkyCanvasHandle, type SkyMode } from './components/SkyCanvas';
import { FloatingHeart } from './components/FloatingHeart';
import { MusicToggle } from './components/MusicToggle';
import { CountdownStage } from './components/CountdownStage';
import { MidnightCelebration } from './components/MidnightCelebration';
import { EnvelopeLetterStage } from './components/EnvelopeLetterStage';
import { NewDelhiStage } from './components/NewDelhiStage';
import { FinalStage } from './components/FinalStage';
import { CurtainEnding } from './components/CurtainEnding';
import { getIstCountdown } from './utils/istTime';
import { musicEngine } from './utils/musicEngine';

type Stage = SkyMode;

const CHAPTERS: { id: Stage; label: string }[] = [
  { id: 'countdown', label: 'Countdown' },
  { id: 'celebration', label: 'Midnight' },
  { id: 'letter', label: 'Letter' },
  { id: 'delhi', label: 'New Delhi' },
  { id: 'finale', label: 'Wish' },
];

export default function App() {
  const [stage, setStage] = useState<Stage>(() =>
    getIstCountdown().isMidnight ? 'celebration' : 'countdown'
  );
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [showCurtainFlash, setShowCurtainFlash] = useState(false);
  const skyRef = useRef<SkyCanvasHandle | null>(null);

  const ensureAudioStarted = useCallback(async () => {
    if (userMuted || musicEngine.isPlaying()) return;
    const ok = await musicEngine.start();
    if (ok) setMusicPlaying(true);
  }, [userMuted]);

  const handleToggleMusic = useCallback(async () => {
    if (musicPlaying) {
      musicEngine.stop();
      setMusicPlaying(false);
      setUserMuted(true);
    } else {
      setUserMuted(false);
      const ok = await musicEngine.start();
      if (ok) setMusicPlaying(true);
    }
  }, [musicPlaying]);

  const handleBurst = useCallback((x: number, y: number, count = 42) => {
    skyRef.current?.triggerHeartBurst(x, y, count);
    musicEngine.playSparkleChime();
  }, []);

  const goToStage = useCallback(
    (next: Stage, triggerSalvo = false) => {
      void ensureAudioStarted();
      setStage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (triggerSalvo) {
        window.setTimeout(() => {
          skyRef.current?.triggerFireworkSalvo(6);
        }, 250);
      }
    },
    [ensureAudioStarted]
  );

  const handleMidnightReached = useCallback(() => {
    setStage('celebration');
    window.setTimeout(() => {
      skyRef.current?.triggerFireworkSalvo(7);
    }, 200);
  }, []);

  const handleOpenWishFromMidnight = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      void ensureAudioStarted();
      const rect = e.currentTarget.getBoundingClientRect();
      skyRef.current?.triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 54);
      musicEngine.playSparkleChime();
      window.setTimeout(() => {
        setStage('letter');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 420);
    },
    [ensureAudioStarted]
  );

  const handleStartCurtain = useCallback(() => {
    setShowCurtainFlash(true);
    window.setTimeout(() => {
      setStage('curtain');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setShowCurtainFlash(false);
    }, 650);
  }, []);

  useEffect(() => {
    if (stage === 'celebration') {
      const id = window.setTimeout(() => {
        skyRef.current?.triggerFireworkSalvo(6);
      }, 300);
      return () => window.clearTimeout(id);
    }
    if (stage === 'finale') {
      const id = window.setTimeout(() => {
        skyRef.current?.triggerFireworkSalvo(4);
      }, 400);
      return () => window.clearTimeout(id);
    }
  }, [stage]);

  // Pop a glowing firework anywhere on click/tap
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-burst-self="true"]')) return;
      skyRef.current?.triggerFireworkPop(e.clientX, e.clientY);
      if (musicEngine.isPlaying()) {
        musicEngine.playSparkleChime();
      }
    };
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  // Subtle initial gentle music cleanup on unmount
  useEffect(() => {
    return () => {
      musicEngine.stop();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#08091a] text-[#fdf6f9]">
        {/* Persistent GPU-accelerated Starry Sky, Fireworks, Confetti & Rose Petal Canvas */}
        <SkyCanvas ref={skyRef} mode={stage} />

        {/* Subtle Minimal Header (<= 15% mobile height) */}
        <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-7">
          <button
            type="button"
            onClick={() => goToStage('countdown')}
            className="pointer-events-auto cursor-pointer font-script text-2xl text-amber-100/95 transition-opacity hover:opacity-100 text-glow-gold whitespace-nowrap shrink-0 sm:text-3xl"
          >
            For <span className="font-name text-[0.86em]">Nishu</span>
          </button>

          <div className="pointer-events-auto shrink-0">
            <MusicToggle playing={musicPlaying} onToggle={handleToggleMusic} />
          </div>
        </header>

        {/* Cursor / Touch Following Interactive Glowing Heart */}
        <FloatingHeart onBurst={handleBurst} />

        {/* Story Stage Views */}
        <main className="relative z-20 w-full">
          <AnimatePresence mode="wait">
            {stage === 'countdown' && (
              <CountdownStage
                key="countdown"
                onMidnightReached={handleMidnightReached}
                onUnlockEarly={() => goToStage('celebration', true)}
              />
            )}

            {stage === 'celebration' && (
              <MidnightCelebration
                key="celebration"
                onOpenWish={handleOpenWishFromMidnight}
              />
            )}

            {stage === 'letter' && (
              <EnvelopeLetterStage
                key="letter"
                onBurst={handleBurst}
                onContinueToDelhi={() => goToStage('delhi', false)}
              />
            )}

            {stage === 'delhi' && (
              <NewDelhiStage
                key="delhi"
                onContinueToFinale={() => goToStage('finale', true)}
              />
            )}

            {stage === 'finale' && (
              <FinalStage
                key="finale"
                onBurst={handleBurst}
                onStartCurtainFade={handleStartCurtain}
                onReplay={() => goToStage('countdown')}
              />
            )}

            {stage === 'curtain' && (
              <CurtainEnding key="curtain" onReplay={() => goToStage('countdown')} />
            )}
          </AnimatePresence>
        </main>

        {/* Subtle Chapter Progress Navigator */}
        {stage !== 'curtain' && (
          <nav
            aria-label="Surprise chapters"
            className="pointer-events-none fixed inset-x-0 bottom-3 z-30 flex justify-center px-4"
          >
            <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-amber-200/18 bg-[#0e0b24]/60 px-2 py-1.5 backdrop-blur-md">
              {CHAPTERS.map((ch) => {
                const active = stage === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => goToStage(ch.id, ch.id === 'celebration' || ch.id === 'finale')}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap sm:px-3 sm:text-xs ${
                      active
                        ? 'bg-gradient-to-r from-pink-300/25 to-amber-200/25 text-amber-50 ring-1 ring-amber-200/40'
                        : 'text-pink-100/60 hover:text-amber-100'
                    }`}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Cinematic Fade Veil for Ending Transition */}
        <AnimatePresence>
          {showCurtainFlash && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="pointer-events-none fixed inset-0 z-50 bg-[#05040e]"
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

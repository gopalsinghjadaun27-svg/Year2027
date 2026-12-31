import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface FinalStageProps {
  onBurst: (x: number, y: number, count?: number) => void;
  onStartCurtainFade: () => void;
  onReplay: () => void;
}

const FINALE_SKY_URL = '/src/assets/images/finale_celebration_sky_1798732049405.jpg';

export function FinalStage({ onBurst, onStartCurtainFade, onReplay }: FinalStageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const handleHeartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 60);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      {/* Painted Finale Celebration Skyline */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#110a24]">
        {!imgFailed && (
          <img
            src={FINALE_SKY_URL}
            alt="Moonlit New Delhi skyline illuminated with golden and blush pink New Year fireworks"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.09] object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0a081e]/72 via-[#1c1030]/42 to-[#0b0719]/82"
        />
      </div>

      {/* Main Emotional Finale Content */}
      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center">
        {/* Interactive Glowing Heart */}
        <motion.button
          type="button"
          onClick={handleHeartClick}
          aria-label="Send a shower of golden and pink hearts"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: [1, 1.12, 1], opacity: 1 }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.18 }}
          whileTap={{ scale: 0.92 }}
          className="mb-7 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-rose-300/35 via-pink-400/25 to-amber-200/25 shadow-[0_0_55px_rgba(255,155,195,0.65),0_0_95px_rgba(245,216,154,0.35)] ring-1 ring-amber-200/55 backdrop-blur-sm"
        >
          <Heart className="h-9 w-9 fill-pink-300 text-amber-100 drop-shadow-[0_0_14px_rgba(255,195,218,0.95)]" />
        </motion.button>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-script text-5xl leading-[1.18] text-amber-50 text-glow-gold sm:text-7xl md:text-[5.2rem]"
          style={{ textWrap: 'balance' }}
        >
          Once Again, Happy New Year{' '}
          <span className="font-name text-[0.86em]">Nishu</span>! ❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48 }}
          className="mt-5 text-lg font-medium tracking-wide text-pink-200 text-glow-pink sm:text-2xl"
        >
          Stay happy. Stay cute. Keep shining.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72 }}
          className="mt-6 max-w-xl text-sm font-light leading-relaxed text-amber-50/92 sm:text-lg"
          style={{ textWrap: 'balance' }}
        >
          Some wishes are sent to everyone. This one was made just for you. ✨
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.96 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={onStartCurtainFade}
            className="glass-button inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-amber-50 whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            <span>Close With a Starry Ending</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-amber-100/25 bg-[#120d26]/55 px-6 py-3 text-sm font-normal text-pink-100/90 backdrop-blur-md transition-colors hover:border-amber-200/55 hover:text-amber-50 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay From Start</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

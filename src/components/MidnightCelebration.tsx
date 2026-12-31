import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface MidnightCelebrationProps {
  onOpenWish: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function MidnightCelebration({ onOpenWish }: MidnightCelebrationProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      {/* Transformed Golden, Pink & Purple Celebration Sky */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(245,216,154,0.38)_0%,rgba(196,112,162,0.32)_32%,rgba(74,40,104,0.72)_68%,#120a24_100%)]" />
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-amber-300/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="animate-cloud-right absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-pink-400/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="animate-cloud-left absolute bottom-0 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-purple-400/20 blur-[105px]"
        />
      </div>

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-amber-200 uppercase sm:text-sm"
        >
          <Sparkles className="h-4 w-4" />
          <span>Midnight · January 1, 2027</span>
          <Sparkles className="h-4 w-4" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-semibold leading-[1.15] tracking-tight text-amber-50 text-glow-gold sm:text-6xl md:text-7xl"
          style={{ textWrap: 'balance' }}
        >
          HAPPY NEW YEAR 2027,
          <span className="mt-2 block font-name text-5xl text-pink-200 text-glow-pink sm:text-7xl md:text-[5.5rem]">
            Nishu! <span className="font-sans not-italic">🎆❤️</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 max-w-xl text-sm font-light leading-relaxed text-amber-50/90 sm:text-lg"
          style={{ textWrap: 'balance' }}
        >
          The sky just lit up in gold and rose just for your new beginning. Take a deep breath, make
          a wish, and open what is waiting below.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.88 }}
          className="mt-10"
        >
          <motion.button
            type="button"
            onClick={onOpenWish}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="glass-button inline-flex min-h-[54px] cursor-pointer items-center gap-3 rounded-full px-9 py-3.5 text-base font-medium text-amber-50 whitespace-nowrap sm:text-lg"
          >
            <Heart className="h-5 w-5 fill-pink-300 text-pink-100" />
            <span>Open Your Special Wish ❤️</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}

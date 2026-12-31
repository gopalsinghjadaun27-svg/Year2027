import { motion } from 'framer-motion';
import { RotateCcw, Heart } from 'lucide-react';

interface CurtainEndingProps {
  onReplay: () => void;
}

export function CurtainEnding({ onReplay }: CurtainEndingProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.8, ease: 'easeInOut' }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#060613] via-[#0c081d] to-[#05040e] px-5 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: [0, 1, 1, 0.88], scale: 1 }}
        transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex max-w-lg flex-col items-center"
      >
        <Heart className="mb-5 h-7 w-7 fill-pink-300/80 text-amber-100/90 drop-shadow-[0_0_18px_rgba(255,184,208,0.75)]" />

        <h2 className="font-script text-5xl leading-snug text-amber-100/95 text-glow-gold sm:text-6xl">
          Happy New Year 2027, <span className="font-name text-[0.86em]">Nishu</span> ❤️
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.78 }}
          transition={{ delay: 1.4, duration: 1.4 }}
          className="mt-4 text-sm font-light tracking-wide text-pink-100/80"
        >
          Always keep smiling. · New Delhi · 2027
        </motion.p>

        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 1 }}
          className="mt-10 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-amber-200/30 bg-white/5 px-6 py-2.5 text-xs font-medium text-amber-100/90 backdrop-blur-sm transition-colors hover:border-amber-200/60 hover:bg-white/10 whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Watch Again</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}

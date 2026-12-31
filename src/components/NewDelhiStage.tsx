import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, ArrowRight, Sparkles } from 'lucide-react';

interface NewDelhiStageProps {
  onContinueToFinale: () => void;
}

const DELHI_SKYLINE_URL = '/src/assets/images/new_delhi_skyline_1798732048021.jpg';

export function NewDelhiStage({ onContinueToFinale }: NewDelhiStageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-5 py-24 text-center"
    >
      {/* Full-bleed Illustrated New Delhi Midnight Skyline */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0c102a]">
        {!imgFailed && (
          <img
            src={DELHI_SKYLINE_URL}
            alt="Dreamy illustrated New Delhi night skyline featuring India Gate and Rashtrapati Bhavan illuminated under a crescent moon"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.09] object-cover object-center"
          />
        )}

        {/* Gentle glowing halos pulsing softly around India Gate & Rashtrapati Bhavan */}
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute bottom-[28%] right-[24%] h-44 w-44 rounded-full bg-amber-300/28 blur-[64px] sm:h-64 sm:w-64"
        />
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute bottom-[34%] left-[16%] h-36 w-52 rounded-full bg-amber-200/22 blur-[60px] sm:h-48 sm:w-72"
          style={{ animationDelay: '1.4s' }}
        />
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute left-[34%] top-[10%] h-32 w-32 rounded-full bg-blue-100/22 blur-[50px]"
          style={{ animationDelay: '0.8s' }}
        />

        {/* Measured scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#080b1f]/80 via-[#080b1f]/20 to-[#080b1f]/82"
        />
      </div>

      {/* Top Message over Night Sky */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto max-w-3xl pt-4"
      >
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-amber-200 uppercase">
          <Moon className="h-3.5 w-3.5" />
          <span>India Gate · Rashtrapati Bhavan · New Delhi</span>
        </p>

        <h2
          className="font-script text-4xl leading-snug text-amber-50 text-glow-gold sm:text-6xl md:text-7xl"
          style={{ textWrap: 'balance' }}
        >
          Sending a little midnight magic all the way to New Delhi. 🌙❤️
        </h2>
      </motion.div>

      {/* Bottom Caption & CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.55 }}
        className="relative z-20 mx-auto flex max-w-xl flex-col items-center pb-6"
      >
        <p className="glass-panel rounded-2xl px-6 py-4 text-sm font-light leading-relaxed text-amber-50/95 sm:text-base">
          Under these twinkling stars, between the warm glow of India Gate and the quiet beauty of
          Rashtrapati Bhavan, may every corner of Delhi feel a little brighter for you this year.
        </p>

        <button
          type="button"
          onClick={onContinueToFinale}
          className="glass-button mt-6 inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full px-8 py-3 text-sm font-medium text-amber-50 whitespace-nowrap sm:text-base"
        >
          <Sparkles className="h-4 w-4 text-amber-200" />
          <span>One Final Wish</span>
          <ArrowRight className="h-4 w-4 text-pink-200" />
        </button>
      </motion.div>
    </motion.section>
  );
}

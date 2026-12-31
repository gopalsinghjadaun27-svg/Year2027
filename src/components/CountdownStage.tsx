import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { formatIstClock, getIstCountdown, padTwo } from '../utils/istTime';

interface CountdownStageProps {
  onMidnightReached: () => void;
  onUnlockEarly: () => void;
}

const BACKDROP_URL = '/src/assets/images/midnight_sky_backdrop_1798732047716.jpg';

function TimeUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="glass-panel relative flex h-20 w-[4.4rem] items-center justify-center overflow-hidden rounded-2xl sm:h-28 sm:w-28 md:h-32 md:w-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-amber-100/10"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl font-semibold tracking-tight text-amber-50 tabular-nums text-glow-gold sm:text-5xl md:text-[3.4rem]"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2.5 text-[11px] font-normal tracking-[0.2em] text-pink-100/80 uppercase sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function CountdownStage({ onMidnightReached, onUnlockEarly }: CountdownStageProps) {
  const [countdown, setCountdown] = useState(() => getIstCountdown());
  const [istClock, setIstClock] = useState(() => formatIstClock());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      const next = getIstCountdown(now);
      setCountdown(next);
      setIstClock(formatIstClock(now));
      if (next.isMidnight) {
        window.clearInterval(id);
        onMidnightReached();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [onMidnightReached]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      {/* Painted Starry Midnight Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08091a]">
        {!imgFailed && (
          <img
            src={BACKDROP_URL}
            alt="Starry midnight sky with lavender and blush clouds"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.04] object-cover opacity-85"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#08091a]/65 via-[#120e29]/45 to-[#08091a]/78"
        />
        {/* Drifting pink, purple, lavender clouds */}
        <div
          aria-hidden="true"
          className="animate-cloud-left absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-purple-400/20 blur-[90px] sm:h-[26rem] sm:w-[26rem]"
        />
        <div
          aria-hidden="true"
          className="animate-cloud-right absolute -right-24 top-16 h-80 w-80 rounded-full bg-pink-300/20 blur-[95px] sm:h-[28rem] sm:w-[28rem]"
        />
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute bottom-20 left-1/2 h-56 w-[32rem] -translate-x-1/2 rounded-full bg-amber-200/10 blur-[100px]"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-3 text-xs font-normal tracking-wide text-amber-100/80 sm:text-sm"
        >
          New Delhi · {istClock} IST · Countdown to January 1, 2027
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-script text-5xl leading-tight text-amber-50 text-glow-gold sm:text-7xl md:text-[5.5rem]"
          style={{ textWrap: 'balance' }}
        >
          Hey <span className="font-name text-[0.86em]">Nishu</span>... ✨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-2 max-w-xl text-base font-light leading-relaxed text-pink-50/90 sm:text-xl"
          style={{ textWrap: 'balance' }}
        >
          Someone has a little surprise waiting just for you.
        </motion.p>

        {/* Glassmorphism IST Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex items-start justify-center gap-2 sm:mt-12 sm:gap-4 md:gap-5"
          role="timer"
          aria-live="off"
          aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds until midnight IST 2027`}
        >
          <TimeUnit value={padTwo(countdown.days)} label="Days" />
          <span
            aria-hidden="true"
            className="mt-5 text-2xl font-light text-amber-200/75 sm:mt-9 sm:text-4xl"
          >
            :
          </span>
          <TimeUnit value={padTwo(countdown.hours)} label="Hours" />
          <span
            aria-hidden="true"
            className="mt-5 text-2xl font-light text-amber-200/75 sm:mt-9 sm:text-4xl"
          >
            :
          </span>
          <TimeUnit value={padTwo(countdown.minutes)} label="Minutes" />
          <span
            aria-hidden="true"
            className="mt-5 text-2xl font-light text-amber-200/75 sm:mt-9 sm:text-4xl"
          >
            :
          </span>
          <TimeUnit value={padTwo(countdown.seconds)} label="Seconds" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.72 }}
          className="mt-10 max-w-lg text-sm font-light tracking-wide text-amber-100/95 text-glow-pink sm:text-base"
        >
          Something magical is waiting for you at midnight... ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={onUnlockEarly}
            className="glass-button inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full px-7 py-3 text-sm font-medium text-amber-50 whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            <span>Open Midnight Surprise Now</span>
            <ArrowRight className="h-4 w-4 text-pink-200" />
          </button>
          <span className="text-xs font-light text-lavender-300/70">
            Unlocks automatically at 12:00 AM IST on Jan 1, 2027
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}

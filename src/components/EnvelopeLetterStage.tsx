import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ArrowRight, Eye, Smile } from 'lucide-react';

interface EnvelopeLetterStageProps {
  onBurst: (x: number, y: number, count?: number) => void;
  onContinueToDelhi: () => void;
}

const BUNNY_URL = '/src/assets/images/cute_rose_character_1798732047654.jpg';

const FLOATING_NOTES = [
  'Made for midnight smiles',
  'For Nishu, from afar ✨',
  'New year, brighter days',
];

export function EnvelopeLetterStage({ onBurst, onContinueToDelhi }: EnvelopeLetterStageProps) {
  const [envelopeState, setEnvelopeState] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const [showConfession, setShowConfession] = useState(false);
  const [showSmileReply, setShowSmileReply] = useState(false);
  const [bunnyFailed, setBunnyFailed] = useState(false);

  const handleOpenEnvelope = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (envelopeState !== 'sealed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
    setEnvelopeState('opening');
    window.setTimeout(() => {
      setEnvelopeState('opened');
    }, 950);
  };

  const handleConfession = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!showConfession) {
      onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
    }
    setShowConfession(true);
  };

  const handleSmile = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 52);
    setShowSmileReply(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-24 sm:px-6"
    >
      {/* Romantic Ambient Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(235,142,182,0.22)_0%,rgba(66,38,94,0.68)_52%,#0c091f_100%)]" />
        <div
          aria-hidden="true"
          className="animate-cloud-left absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-pink-400/15 blur-[105px]"
        />
        <div
          aria-hidden="true"
          className="animate-cloud-right absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-amber-300/12 blur-[105px]"
        />
      </div>

      {/* Floating subtle romantic notes on desktop */}
      <div className="pointer-events-none fixed inset-0 z-10 hidden lg:block" aria-hidden="true">
        {FLOATING_NOTES.map((note, idx) => (
          <motion.span
            key={note}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.22, 0.55, 0.22], y: [0, -14, 0] }}
            transition={{
              duration: 7 + idx * 1.6,
              repeat: Infinity,
              delay: idx * 1.2,
              ease: 'easeInOut',
            }}
            style={{
              left: idx === 0 ? '6%' : idx === 1 ? '81%' : '8%',
              top: idx === 0 ? '26%' : idx === 1 ? '34%' : '76%',
            }}
            className="font-name absolute text-base text-pink-200/75"
          >
            {note}
          </motion.span>
        ))}
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {envelopeState !== 'opened' ? (
            <motion.div
              key="envelope-view"
              initial={{ opacity: 0, y: 28, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -32, scale: 0.94 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center text-center"
            >
              <p className="mb-3 text-xs font-medium tracking-[0.22em] text-amber-200/85 uppercase">
                A Sealed Midnight Letter
              </p>
              <h2 className="font-script text-5xl text-amber-50 text-glow-gold sm:text-6xl">
                For <span className="font-name text-[0.86em]">Nishu</span> ❤️
              </h2>
              <p className="mt-2 max-w-md text-sm font-light text-pink-100/80">
                Tap the glowing wax seal to open your letter.
              </p>

              {/* Glowing Interactive Envelope */}
              <div className="perspective-1200 mt-10 flex w-full justify-center">
                <motion.button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Open the glowing envelope for Nishu"
                  whileHover={envelopeState === 'sealed' ? { y: -6, scale: 1.02 } : undefined}
                  whileTap={envelopeState === 'sealed' ? { scale: 0.98 } : undefined}
                  className="animate-gentle-float group relative h-[215px] w-full max-w-[360px] cursor-pointer rounded-2xl bg-gradient-to-br from-[#fae8df] via-[#f5dce0] to-[#efd2c6] shadow-[0_30px_80px_rgba(244,143,177,0.32),0_0_50px_rgba(245,216,154,0.22)] ring-1 ring-amber-200/60 sm:h-[250px] sm:max-w-[420px]"
                >
                  {/* Inner letter peeking out during opening */}
                  <motion.div
                    initial={{ y: 0 }}
                    animate={envelopeState === 'opening' ? { y: -90, opacity: 1 } : { y: 0, opacity: 0.95 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                    className="paper-letter absolute inset-x-6 top-6 bottom-6 z-10 flex flex-col items-center justify-center rounded-lg px-4"
                  >
                    <span className="font-script text-3xl text-[#b24c6f]">
                      Dear <span className="font-name text-[0.86em]">Nishu</span>,
                    </span>
                    <span className="mt-1 text-xs font-light text-[#6e465c]">
                      A very Happy New Year 2027...
                    </span>
                  </motion.div>

                  {/* Envelope side/bottom folds */}
                  <svg
                    viewBox="0 0 400 240"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
                    preserveAspectRatio="none"
                  >
                    <polygon points="0,0 200,132 0,240" fill="rgba(235,198,200,0.92)" />
                    <polygon points="400,0 200,132 400,240" fill="rgba(229,188,192,0.92)" />
                    <polygon points="0,240 200,118 400,240" fill="rgba(248,225,220,0.98)" />
                  </svg>

                  {/* Top triangular flap that rotates open */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={{ rotateX: envelopeState === 'opening' ? -175 : 0 }}
                    transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%]"
                  >
                    <svg viewBox="0 0 400 140" className="h-full w-full" preserveAspectRatio="none">
                      <polygon
                        points="0,0 400,0 200,138"
                        fill="rgba(243,210,206,0.99)"
                        stroke="rgba(205,152,140,0.45)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </motion.div>

                  {/* Wax Heart Seal */}
                  <motion.div
                    animate={
                      envelopeState === 'opening'
                        ? { scale: 0, opacity: 0 }
                        : { scale: [1, 1.08, 1], opacity: 1 }
                    }
                    transition={
                      envelopeState === 'opening'
                        ? { duration: 0.25 }
                        : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="absolute left-1/2 top-[53%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#d94d78] via-[#b8325a] to-[#871f3e] shadow-[0_8px_24px_rgba(184,50,90,0.6),0_0_26px_rgba(255,184,208,0.65)] ring-2 ring-amber-200/70"
                  >
                    <Heart className="h-6 w-6 fill-amber-100 text-amber-100" />
                  </motion.div>

                  <span className="sr-only">Open envelope</span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter-view"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center"
            >
              {/* Handwritten Romantic Letter Card */}
              <article className="paper-letter relative w-full rounded-[28px] px-6 py-9 sm:px-12 sm:py-12">
                {/* Delicate corner flourishes */}
                <Sparkles
                  aria-hidden="true"
                  className="absolute right-6 top-6 h-5 w-5 text-[#c9925e]/70"
                />
                <div className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#a06378] uppercase">
                  <span>Midnight · New Delhi</span>
                  <span aria-hidden="true">·</span>
                  <span>2027</span>
                </div>

                <h2 className="font-script text-5xl leading-tight text-[#a8385d] sm:text-6xl">
                  Dear <span className="font-name text-[0.86em]">Nishu</span>, ❤️
                </h2>

                <div className="mt-6 space-y-4 text-[15px] font-normal leading-[1.82] text-[#3d2536] sm:text-[16px]">
                  <p>First of all, a very Happy New Year 2027!</p>
                  <p>
                    I don&apos;t know how your previous year went, but I genuinely hope this new
                    year brings you countless reasons to smile.
                  </p>
                  <p>
                    May your days be filled with happiness, your dreams find their wings, and your
                    life become as beautiful as your smile.
                  </p>
                  <p>
                    And honestly, New Delhi is already a special city, but I think it became a
                    little more beautiful because someone like you lives there. 😉
                  </p>
                  <p>
                    I hope this year surprises you with beautiful moments, unexpected happiness,
                    endless laughter and everything your heart wishes for.
                  </p>
                  <p>
                    May every morning bring you new hope, every evening bring you peace, and every
                    little moment give you a reason to smile.
                  </p>
                  <p>Keep smiling, keep shining, and never lose that cute little charm of yours.</p>
                  <p className="italic text-[#6b3b52]">
                    One little wish from someone who wanted to make your midnight a little more
                    special...
                  </p>
                  <p className="font-medium text-[#8f2d4f]">
                    May 2027 be as lovely, beautiful and special as you are. ❤️
                  </p>
                </div>

                <div className="mt-9 border-t border-[#d8a7a7]/45 pt-6 text-right">
                  <p className="text-sm font-normal text-[#7a4b61]">With a little smile,</p>
                  <p className="mt-1 font-script text-3xl text-[#a8385d] sm:text-4xl">
                    Someone who wanted to wish you differently. ✨
                  </p>
                </div>
              </article>

              {/* Cute Character Holding a Red Rose + Interactive Confession & Smile Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.35 }}
                className="glass-panel mt-10 flex w-full flex-col items-center gap-6 rounded-[28px] px-6 py-8 text-center sm:flex-row sm:items-center sm:px-8 sm:text-left"
              >
                <div className="animate-gentle-float relative h-40 w-40 shrink-0 sm:h-44 sm:w-44">
                  {!bunnyFailed ? (
                    <img
                      src={BUNNY_URL}
                      alt="Cute storybook bunny holding a red rose for Nishu"
                      referrerPolicy="no-referrer"
                      onError={() => setBunnyFailed(true)}
                      className="bunny-mask h-full w-full rounded-full object-cover mix-blend-lighten"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-pink-400/30 to-amber-200/20">
                      <Heart className="h-14 w-14 fill-rose-400 text-rose-100" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col items-center sm:items-start">
                  <p className="font-script text-3xl text-pink-200 text-glow-pink sm:text-4xl">
                    A little rose for you...
                  </p>
                  <p className="mt-1 text-sm font-light text-amber-50/80">
                    Before you leave this letter, there are two tiny things waiting for you to tap.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                    <button
                      type="button"
                      onClick={handleConfession}
                      className="glass-button inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-amber-50 whitespace-nowrap sm:text-sm"
                    >
                      <Eye className="h-4 w-4 text-amber-200" />
                      <span>One More Thing... 👀</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSmile}
                      className="glass-button inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-amber-50 whitespace-nowrap sm:text-sm"
                    >
                      <Smile className="h-4 w-4 text-pink-200" />
                      <span>Did I Make You Smile? 😊</span>
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Revealed Interactive Messages */}
              <div className="mt-4 flex w-full flex-col gap-3">
                <AnimatePresence>
                  {showConfession && (
                    <motion.div
                      initial={{ opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="glass-panel rounded-2xl px-6 py-5 text-center"
                    >
                      <p className="text-xs font-medium tracking-[0.16em] text-pink-200/80 uppercase">
                        Okay, I have a confession...
                      </p>
                      <p className="mt-2 font-script text-3xl leading-snug text-amber-50 text-glow-gold sm:text-4xl">
                        Your smile might just be one of my favourite things. 🙈❤️
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {showSmileReply && (
                    <motion.div
                      initial={{ opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="glass-panel rounded-2xl px-6 py-5 text-center"
                    >
                      <p className="font-script text-3xl leading-snug text-pink-200 text-glow-pink sm:text-4xl">
                        Mission accomplished! Because making you smile was the whole point. ❤️
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Continue to New Delhi Special Scene */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-10"
              >
                <button
                  type="button"
                  onClick={onContinueToDelhi}
                  className="glass-button inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full px-8 py-3 text-sm font-medium text-amber-50 whitespace-nowrap sm:text-base"
                >
                  <span>A Midnight Wish for New Delhi</span>
                  <ArrowRight className="h-4 w-4 text-amber-200" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

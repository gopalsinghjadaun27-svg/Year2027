import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FloatingHeartProps {
  onBurst: (x: number, y: number) => void;
}

const WHISPERS = [
  'Made just for you ❤️',
  'Keep shining, Nishu ✨',
  'Happy 2027! 🎆',
  'One tiny wish for you',
  'Your smile is magic',
  'Sending love to Delhi 🌙',
];

export function FloatingHeart({ onBurst }: FloatingHeartProps) {
  const rawX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth - 78 : 260);
  const rawY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight - 150 : 420);
  const springX = useSpring(rawX, { stiffness: 75, damping: 18, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 75, damping: 18, mass: 0.7 });

  const [whisper, setWhisper] = useState<{ id: number; text: string; x: number; y: number } | null>(
    null
  );
  const [pulseKey, setPulseKey] = useState(0);
  const [whisperIdx, setWhisperIdx] = useState(0);

  useEffect(() => {
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer) return;
      const offsetX = 28;
      const offsetY = 26;
      const clampedX = Math.max(24, Math.min(window.innerWidth - 56, e.clientX + offsetX));
      const clampedY = Math.max(64, Math.min(window.innerHeight - 80, e.clientY + offsetY));
      rawX.set(clampedX);
      rawY.set(clampedY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      rawX.set(Math.max(24, Math.min(window.innerWidth - 56, touch.clientX + 18)));
      rawY.set(Math.max(64, Math.min(window.innerHeight - 80, touch.clientY - 42)));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [rawX, rawY]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    onBurst(cx, cy);
    setPulseKey((k) => k + 1);
    const text = WHISPERS[whisperIdx % WHISPERS.length];
    setWhisperIdx((i) => i + 1);
    setWhisper({
      id: Date.now(),
      text,
      x: Math.max(90, Math.min(window.innerWidth - 90, cx)),
      y: Math.max(70, cy - 34),
    });
    window.setTimeout(() => {
      setWhisper((prev) => (prev && Date.now() - prev.id >= 1700 ? null : prev));
    }, 1850);
  };

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.button
          key={pulseKey}
          type="button"
          data-burst-self="true"
          onClick={handleClick}
          aria-label="Tap the glowing heart for a burst of sparkles"
          title="Click me for a little magic"
          initial={{ scale: 0.92 }}
          animate={{ scale: [1, 1.14, 1] }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.88 }}
          className="pointer-events-auto relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-rose-300/35 via-pink-400/25 to-amber-200/25 shadow-[0_0_24px_rgba(255,140,180,0.65)] ring-1 ring-amber-200/45 backdrop-blur-sm"
        >
          <Heart className="h-5 w-5 fill-pink-300 text-amber-100 drop-shadow-[0_0_8px_rgba(255,184,208,0.95)]" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {whisper && (
          <motion.div
            key={whisper.id}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: -18, scale: 1 }}
            exit={{ opacity: 0, y: -38, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: whisper.x, top: whisper.y, transform: 'translate(-50%, -50%)' }}
            className="pointer-events-none fixed z-50 whitespace-nowrap text-xs font-medium tracking-wide text-amber-100 text-glow-gold sm:text-sm"
          >
            {whisper.text}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

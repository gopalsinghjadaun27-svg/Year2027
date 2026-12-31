import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  playing: boolean;
  onToggle: () => void;
}

export function MusicToggle({ playing, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      className="flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-amber-200/30 bg-[#14102d]/65 px-3.5 text-xs font-medium text-amber-100/95 shadow-[0_8px_24px_rgba(6,4,18,0.45)] backdrop-blur-md transition-colors hover:border-amber-200/60 hover:bg-[#1e1740]/80 whitespace-nowrap"
    >
      {playing ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-amber-200" />
          <span className="hidden sm:inline">Music On</span>
          <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
            <span className="animate-eq-bar h-full w-[2px] rounded-full bg-pink-300" />
            <span
              className="animate-eq-bar h-full w-[2px] rounded-full bg-amber-200"
              style={{ animationDelay: '0.2s' }}
            />
            <span
              className="animate-eq-bar h-full w-[2px] rounded-full bg-purple-200"
              style={{ animationDelay: '0.4s' }}
            />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-pink-200/80" />
          <span className="hidden sm:inline">Play Music</span>
        </>
      )}
    </button>
  );
}

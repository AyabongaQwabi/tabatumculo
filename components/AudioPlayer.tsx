"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

interface AudioPlayerProps {
  src: string;
  title: string;
  compact?: boolean;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioPlayer({ src, title, compact = false }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const labelId = useId();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration || 0);
    const onEnded = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
    };
  }, [src]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play();
      setPlaying(true);
    }
  }, [playing]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      togglePlay();
    }
  };

  const pct = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div
      className={`flex items-center gap-4 rounded-xl ${
        compact ? "p-3" : "p-4"
      } ${compact ? "bg-charcoal/40" : "bg-transparent"}`}
      role="group"
      aria-labelledby={labelId}
    >
      <audio ref={audioRef} src={src} preload="metadata" />
      <span id={labelId} className="sr-only">
        Preview: {title}
      </span>

      <button
        type="button"
        onClick={togglePlay}
        onKeyDown={handleKeyDown}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        aria-pressed={playing}
        className={`flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-pink ${
          playing
            ? "h-11 w-11 bg-neon-pink text-charcoal shadow-[0_0_20px_rgba(255,46,136,0.4)]"
            : "h-11 w-11 border border-neon-pink/40 bg-charcoal/80 text-neon-pink hover:border-neon-pink hover:bg-neon-pink/10"
        }`}
      >
        {playing ? (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg className="ml-0.5 h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        {!compact && (
          <p className="mb-2 truncate text-xs tracking-[0.15em] text-rose/80 uppercase">
            {title}
          </p>
        )}
        <div
          className="relative h-1 overflow-hidden rounded-full bg-charcoal/60"
          role="progressbar"
          aria-valuenow={Math.round(pct)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Playback progress"
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-pink to-rose transition-[width] duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between font-body text-[10px] tracking-wider text-bone/45">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}

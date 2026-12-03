import { useCallback, useEffect, useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';

type AudioEvent = SyntheticEvent<HTMLAudioElement>;

type Options = {
  /** File to play. undefined stops playback. */
  src: string | undefined;
  /** Changing this starts `src` from the beginning, even if `src` is the same. */
  playId: number;
  playbackRate: number;
};

/**
 * Drives a native <audio> element and mirrors its state into React.
 * Spread `bind` onto the <audio> element.
 */
export function useAudioPlayer({ src, playId, playbackRate }: Options) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!src) {
      audio.pause();
      return;
    }
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }, [src, playId]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.defaultPlaybackRate = playbackRate;
    audio.playbackRate = playbackRate;
  }, [playbackRate]);

  const play = useCallback(() => {
    audioRef.current?.play().catch(() => {});
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const max = Number.isFinite(audio.duration) ? audio.duration : time;
    audio.currentTime = Math.min(Math.max(time, 0), max);
    setCurrentTime(audio.currentTime);
  }, []);

  const skip = useCallback(
    (delta: number) => {
      const audio = audioRef.current;
      if (audio) seek(audio.currentTime + delta);
    },
    [seek]
  );

  const bind = {
    ref: audioRef,
    src,
    preload: 'auto',
    onPlay: () => setIsPlaying(true),
    onPause: () => setIsPlaying(false),
    onLoadStart: () => {
      setIsLoading(true);
      setHasError(false);
      setCurrentTime(0);
      setDuration(0);
    },
    // Some browsers reset the rate when a new file loads.
    onLoadedMetadata: (e: AudioEvent) => {
      e.currentTarget.playbackRate = playbackRate;
    },
    onWaiting: () => setIsLoading(true),
    onCanPlay: () => setIsLoading(false),
    onPlaying: () => setIsLoading(false),
    onTimeUpdate: (e: AudioEvent) => setCurrentTime(e.currentTarget.currentTime),
    onDurationChange: (e: AudioEvent) => {
      const d = e.currentTarget.duration;
      setDuration(Number.isFinite(d) ? d : 0);
    },
    onError: (e: AudioEvent) => {
      // An <audio> without a src also fires error; ignore that case.
      if (!e.currentTarget.getAttribute('src')) return;
      setHasError(true);
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  return { bind, isPlaying, isLoading, hasError, currentTime, duration, play, pause, toggle, seek, skip };
}

import { useCallback, useEffect, useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';

type AudioEvent = SyntheticEvent<HTMLAudioElement>;

/** Tells the OS media controls (notification / lock screen) where playback is, so their seek bar is right. */
function syncPositionState(audio: HTMLAudioElement) {
  if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
  const { duration, currentTime, playbackRate } = audio;
  try {
    if (Number.isFinite(duration) && duration > 0) {
      navigator.mediaSession.setPositionState({ duration, position: Math.min(currentTime, duration), playbackRate: playbackRate || 1 });
    } else {
      navigator.mediaSession.setPositionState();
    }
  } catch {
    // Some browsers reject edge values; the controls still work without a seek bar.
  }
}

/**
 * Drives a single native <audio> element and mirrors its state into React.
 * Spread `bind` onto the <audio> element.
 *
 * Tracks are started with `load()`, which touches the element directly instead of waiting for a
 * React render. This matters for background playback: when a track ends with the phone locked,
 * the next one must start inside the `ended` event, or the OS may suspend the page first.
 */
export function useAudioPlayer({ playbackRate }: { playbackRate: number }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.defaultPlaybackRate = playbackRate;
    audio.playbackRate = playbackRate;
  }, [playbackRate]);

  /** Starts `src` from the beginning (even if it is the current file). undefined stops and unloads. */
  const load = useCallback((src: string | undefined) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!src) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      return;
    }
    if (audio.getAttribute('src') === src) {
      audio.currentTime = 0;
    } else {
      audio.src = src;
    }
    audio.play().catch(() => {});
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (audio?.getAttribute('src')) audio.play().catch(() => {});
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }, [play]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.getAttribute('src')) return;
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
    preload: 'auto',
    onPlay: (e: AudioEvent) => {
      setIsPlaying(true);
      syncPositionState(e.currentTarget);
    },
    onPause: (e: AudioEvent) => {
      setIsPlaying(false);
      syncPositionState(e.currentTarget);
    },
    onLoadStart: () => {
      setIsLoading(true);
      setHasError(false);
      setCurrentTime(0);
      setDuration(0);
    },
    onLoadedMetadata: (e: AudioEvent) => {
      // Some browsers reset the rate when a new file loads.
      e.currentTarget.playbackRate = e.currentTarget.defaultPlaybackRate;
      syncPositionState(e.currentTarget);
    },
    onWaiting: () => setIsLoading(true),
    onCanPlay: () => setIsLoading(false),
    onPlaying: () => setIsLoading(false),
    onTimeUpdate: (e: AudioEvent) => setCurrentTime(e.currentTarget.currentTime),
    onDurationChange: (e: AudioEvent) => {
      const d = e.currentTarget.duration;
      setDuration(Number.isFinite(d) ? d : 0);
      syncPositionState(e.currentTarget);
    },
    onRateChange: (e: AudioEvent) => syncPositionState(e.currentTarget),
    onSeeked: (e: AudioEvent) => syncPositionState(e.currentTarget),
    onEmptied: () => {
      setIsPlaying(false);
      setIsLoading(false);
      setCurrentTime(0);
      setDuration(0);
    },
    onError: (e: AudioEvent) => {
      // An <audio> without a src also fires error; ignore that case.
      if (!e.currentTarget.getAttribute('src')) return;
      setHasError(true);
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  return { bind, isPlaying, isLoading, hasError, currentTime, duration, load, play, pause, toggle, seek, skip };
}

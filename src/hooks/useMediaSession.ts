import { useEffect, useRef } from 'react';
import { isIOS } from '../core/platform';

type Metadata = { title: string; artist: string; album: string };

type Handlers = {
  play: () => void;
  pause: () => void;
  previous: () => void;
  next: () => void;
  /** Seconds to move; negative goes back. `offset` is what the OS asked for, if anything. */
  skip: (offset: number | undefined, direction: -1 | 1) => void;
  seekTo: (time: number) => void;
};

const ARTWORK: MediaImage[] = [
  { src: `${import.meta.env.BASE_URL}icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
  { src: `${import.meta.env.BASE_URL}icons/icon-512.png`, sizes: '512x512', type: 'image/png' }
];

function setHandler(action: MediaSessionAction, handler: MediaSessionActionHandler | null) {
  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch {
    // action not supported by this browser
  }
}

/**
 * Lock-screen, notification and headphone controls.
 * The playback position for the seek bar is reported by useAudioPlayer.
 */
export function useMediaSession(metadata: Metadata | null, isPlaying: boolean, handlers: Handlers) {
  const { title, artist, album } = metadata ?? {};
  const hasTrack = Boolean(title);

  // Handlers are read through a ref, so they are registered once but always see current state.
  const handlersRef = useRef(handlers);
  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = title ? new MediaMetadata({ title, artist, album, artwork: ARTWORK }) : null;
  }, [title, artist, album]);

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.playbackState = !hasTrack ? 'none' : isPlaying ? 'playing' : 'paused';
  }, [hasTrack, isPlaying]);

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const h = () => handlersRef.current;
    const actions: [MediaSessionAction, MediaSessionActionHandler][] = [
      ['play', () => h().play()],
      ['pause', () => h().pause()],
      ['stop', () => h().pause()],
      ['previoustrack', () => h().previous()],
      ['nexttrack', () => h().next()],
      ['seekto', (d) => d.seekTime !== undefined && h().seekTo(d.seekTime)]
    ];
    // iOS shows either skip buttons or previous/next track buttons, never both.
    // Track buttons are more useful there, and the seek bar covers fine adjustments.
    if (!isIOS()) {
      actions.push(['seekbackward', (d) => h().skip(d.seekOffset, -1)], ['seekforward', (d) => h().skip(d.seekOffset, 1)]);
    }
    for (const [action, handler] of actions) setHandler(action, handler);
    return () => {
      for (const [action] of actions) setHandler(action, null);
    };
  }, []);
}

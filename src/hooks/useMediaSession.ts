import { useEffect } from 'react';

type Metadata = { title: string; artist: string; album: string };

type Handlers = {
  play: () => void;
  pause: () => void;
  previous: () => void;
  next: () => void;
  seekBackward: () => void;
  seekForward: () => void;
};

/** Lock-screen, notification and headphone controls. */
export function useMediaSession(metadata: Metadata | null, handlers: Handlers) {
  const { title, artist, album } = metadata ?? {};

  useEffect(() => {
    if (!('mediaSession' in navigator) || !title) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title, artist, album });
  }, [title, artist, album]);

  // Re-registered every render so the handlers always see current state.
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const actions: [MediaSessionAction, () => void][] = [
      ['play', handlers.play],
      ['pause', handlers.pause],
      ['previoustrack', handlers.previous],
      ['nexttrack', handlers.next],
      ['seekbackward', handlers.seekBackward],
      ['seekforward', handlers.seekForward]
    ];
    for (const [action, handler] of actions) {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch {
        // action not supported by this browser
      }
    }
  });
}

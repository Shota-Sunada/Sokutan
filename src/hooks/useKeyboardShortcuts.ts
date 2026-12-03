import { useEffect } from 'react';

type Handlers = {
  toggle: () => void;
  back: () => void;
  forward: () => void;
};

const TYPING_TAGS = ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'];

/** Desktop shortcuts: Space = play/pause, ← / → = skip. */
export function useKeyboardShortcuts(enabled: boolean, handlers: Handlers) {
  useEffect(() => {
    if (!enabled) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (TYPING_TAGS.includes((e.target as HTMLElement).tagName)) return;
      if (e.key === ' ') {
        e.preventDefault();
        handlers.toggle();
      } else if (e.key === 'ArrowLeft') {
        handlers.back();
      } else if (e.key === 'ArrowRight') {
        handlers.forward();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
}

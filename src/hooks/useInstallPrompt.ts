import { useCallback, useSyncExternalStore } from 'react';
import { isIOS } from '../core/platform';

/** Chromium-only event; not in the TypeScript DOM types. */
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

/** How this browser can install the app: its own dialog, Safari's share menu, or only by the user from the browser menu. */
export type InstallMethod = 'prompt' | 'ios' | 'manual';

// The event can fire before React mounts, so it is captured at module load.
let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // Hide the browser's own mini-infobar; we show our modal instead.
    deferred = e as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    notify();
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

export function useInstallPrompt() {
  const event = useSyncExternalStore(subscribe, () => deferred);
  const installed = useSyncExternalStore(subscribe, isStandalone);

  const method: InstallMethod = event ? 'prompt' : isIOS() ? 'ios' : 'manual';

  /** Shows the browser's install dialog. Resolves true if the user accepted. */
  const install = useCallback(async () => {
    if (!deferred) return false;
    const current = deferred;
    deferred = null; // The event can be used only once.
    notify();
    await current.prompt();
    const { outcome } = await current.userChoice;
    return outcome === 'accepted';
  }, []);

  return { installed, method, install };
}

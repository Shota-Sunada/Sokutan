/**
 * localStorage keys. The names are kept from earlier versions so that
 * settings saved by users carry over.
 */
export type StorageKey = 'BookLastSelected' | 'repeatMode' | 'playbackRate' | 'customRepeatStart' | 'customRepeatEnd' | 'history' | 'tutorialDone' | 'installPrompt';

// localStorage can throw (private mode, storage disabled); the app works without it.

export function readStorage(key: StorageKey): string | undefined {
  try {
    return localStorage.getItem(key) ?? undefined;
  } catch {
    return undefined;
  }
}

export function writeStorage(key: StorageKey, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

import { readStorage, writeStorage } from './storage';

/** After "あとで", the install suggestion comes back after this many days. */
export const INSTALL_SNOOZE_DAYS = 14;

const DAY_MS = 24 * 60 * 60 * 1000;
const NEVER = 'never';

/** Whether the install modal may open by itself (the user has not turned it off or snoozed it). */
export function canSuggestInstall(now = Date.now()) {
  const saved = readStorage('installPrompt');
  if (saved === NEVER) return false;
  const snoozedAt = Number(saved);
  return !(snoozedAt > 0 && now - snoozedAt < INSTALL_SNOOZE_DAYS * DAY_MS);
}

export function snoozeInstall(now = Date.now()) {
  writeStorage('installPrompt', String(now));
}

export function neverSuggestInstall() {
  writeStorage('installPrompt', NEVER);
}

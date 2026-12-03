import type { RepeatMode, RepeatRange } from './types';

export const REPEAT_LABELS: Record<RepeatMode, string> = {
  off: 'オフ',
  one: 'これをくり返す',
  all: '連続再生',
  custom: '範囲指定'
};

export const REPEAT_MODES = Object.keys(REPEAT_LABELS) as RepeatMode[];

export const isRepeatMode = (value: unknown): value is RepeatMode => REPEAT_MODES.includes(value as RepeatMode);

/** Moves `offset` tracks from `trackNo`, wrapping around at both ends. From "no track" (0), next is 1 and previous is the last. */
export function wrapTrack(trackNo: number, offset: number, total: number) {
  if (trackNo === 0) return offset > 0 ? 1 : total;
  return ((((trackNo - 1 + offset) % total) + total) % total) + 1;
}

export function clampRange(range: RepeatRange, total: number): RepeatRange {
  const clamp = (n: number) => Math.min(Math.max(Math.round(n) || 1, 1), total);
  return { start: clamp(range.start), end: clamp(range.end) };
}

/**
 * Which track to play when `trackNo` finishes, or null to stop.
 * 'one' never reaches here: it is handled by the <audio loop> attribute.
 */
export function nextTrackOnEnd(mode: RepeatMode, range: RepeatRange, trackNo: number, total: number): number | null {
  switch (mode) {
    case 'all':
      return wrapTrack(trackNo, 1, total);
    case 'custom': {
      const lo = Math.min(range.start, range.end);
      const hi = Math.max(range.start, range.end);
      return trackNo < lo || trackNo >= hi ? lo : trackNo + 1;
    }
    default:
      return null;
  }
}

import { clampRange, isRepeatMode } from '../core/playlist';
import type { RepeatMode, RepeatRange } from '../core/types';
import { usePersistentState } from './usePersistentState';

const loadMode = (raw: string | undefined): RepeatMode => (isRepeatMode(raw) ? raw : 'off');
const loadNumber = (fallback: number) => (raw: string | undefined) => Number(raw) || fallback;
const loadStart = loadNumber(1);
const loadEnd = loadNumber(Number.MAX_SAFE_INTEGER); // clamped to the last track below

/** Repeat mode and the range used by the 'custom' mode. The range is kept within the current book. */
export function useRepeat(total: number) {
  const [mode, setMode] = usePersistentState('repeatMode', loadMode);
  const [start, setStart] = usePersistentState('customRepeatStart', loadStart);
  const [end, setEnd] = usePersistentState('customRepeatEnd', loadEnd);

  const range = clampRange({ start, end }, total);

  const setRange = (next: RepeatRange) => {
    const clamped = clampRange(next, total);
    setStart(clamped.start);
    setEnd(clamped.end);
  };

  return { mode, setMode, range, setRange };
}

import { useCallback } from 'react';
import { HISTORY_LIMIT } from '../core/config';
import { getAudio, getBook, getTrackTitle, isBookId, isSameTrack } from '../core/library';
import type { HistoryEntry, TrackPosition } from '../core/types';
import { usePersistentState } from './usePersistentState';

function loadHistory(raw: string | undefined): HistoryEntry[] {
  try {
    const parsed = JSON.parse(raw ?? '[]') as HistoryEntry[];
    if (!Array.isArray(parsed)) return [];
    // Drop broken entries and the duplicates older versions could store.
    return parsed.filter((e, i) => isBookId(e?.bookId) && e.trackNo > 0 && parsed.findIndex((o) => isSameTrack(o, e)) === i);
  } catch {
    return [];
  }
}

const saveHistory = (entries: HistoryEntry[]) => JSON.stringify(entries);

/** Recently played tracks, newest first, without duplicates. */
export function useHistory() {
  const [entries, setEntries] = usePersistentState('history', loadHistory, saveHistory);

  const record = useCallback(
    (position: TrackPosition) => {
      const book = getBook(position.bookId);
      const entry: HistoryEntry = {
        ...position,
        bookName: book.title,
        audioName: getAudio(book, position.audioId).name,
        trackName: `${position.trackNo}. ${getTrackTitle(book, position.trackNo)}`
      };
      setEntries([entry, ...entries.filter((e) => !isSameTrack(e, position))].slice(0, HISTORY_LIMIT));
    },
    [entries, setEntries]
  );

  const clear = useCallback(() => setEntries([]), [setEntries]);

  return { entries, record, clear };
}

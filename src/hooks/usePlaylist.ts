import { useState } from 'react';
import { books, getAudio, getBook, getTrackTitle, getTrackUrl, isBookId } from '../core/library';
import { wrapTrack } from '../core/playlist';
import type { BookId, TrackPosition } from '../core/types';
import { usePersistentState } from './usePersistentState';

const loadBookId = (raw: string | undefined): BookId => (isBookId(raw) ? raw : books[0].id);

type Options = {
  /**
   * Called synchronously on every jump, with the file to play (undefined when no track is selected).
   * Start playback here, not in an effect, so it also works while the page is in the background.
   */
  onChange: (position: TrackPosition, src: string | undefined) => void;
};

/** What is selected: book, audio type and track, and moving between tracks. */
export function usePlaylist({ onChange }: Options) {
  const [bookId, setBookId] = usePersistentState('BookLastSelected', loadBookId);
  const [audioId, setAudioId] = useState(0);
  const [trackNo, setTrackNo] = useState(0);

  const book = getBook(bookId);
  const total = book.sections.length;
  const position: TrackPosition = { bookId, audioId, trackNo };

  function goTo(next: TrackPosition) {
    setBookId(next.bookId);
    setAudioId(next.audioId);
    setTrackNo(next.trackNo);
    onChange(next, next.trackNo > 0 ? getTrackUrl(getBook(next.bookId), next.audioId, next.trackNo) : undefined);
  }

  return {
    book,
    total,
    position,
    hasTrack: trackNo > 0,
    trackTitle: getTrackTitle(book, trackNo),
    audioName: getAudio(book, audioId).name,

    goTo,
    selectBook: (id: BookId) => goTo({ bookId: id, audioId: 0, trackNo: 0 }),
    selectAudio: (id: number) => goTo({ ...position, audioId: id }),
    selectTrack: (no: number) => goTo({ ...position, trackNo: no }),
    moveTrack: (offset: number) => goTo({ ...position, trackNo: wrapTrack(trackNo, offset, total) })
  };
}

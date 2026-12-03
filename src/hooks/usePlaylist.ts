import { useState } from 'react';
import { books, getAudio, getBook, getTrackTitle, getTrackUrl, isBookId } from '../core/library';
import { wrapTrack } from '../core/playlist';
import type { BookId, TrackPosition } from '../core/types';
import { usePersistentState } from './usePersistentState';

const loadBookId = (raw: string | undefined): BookId => (isBookId(raw) ? raw : books[0].id);

type Options = {
  /** Called every time a track starts from the user's or the repeat's choice. */
  onEnter: (position: TrackPosition) => void;
};

/** What is selected: book, audio type and track, and moving between tracks. */
export function usePlaylist({ onEnter }: Options) {
  const [bookId, setBookId] = usePersistentState('BookLastSelected', loadBookId);
  const [audioId, setAudioId] = useState(0);
  const [trackNo, setTrackNo] = useState(0);
  // Bumped on every jump, so choosing the same track again restarts it.
  const [playId, setPlayId] = useState(0);

  const book = getBook(bookId);
  const total = book.sections.length;
  const position: TrackPosition = { bookId, audioId, trackNo };

  function goTo(next: TrackPosition) {
    setBookId(next.bookId);
    setAudioId(next.audioId);
    setTrackNo(next.trackNo);
    if (next.trackNo > 0) {
      setPlayId((n) => n + 1);
      onEnter(next);
    }
  }

  return {
    book,
    total,
    position,
    playId,
    hasTrack: trackNo > 0,
    trackTitle: getTrackTitle(book, trackNo),
    audioName: getAudio(book, audioId).name,
    src: trackNo > 0 ? getTrackUrl(book, audioId, trackNo) : undefined,

    goTo,
    selectBook: (id: BookId) => goTo({ bookId: id, audioId: 0, trackNo: 0 }),
    selectAudio: (id: number) => goTo({ ...position, audioId: id }),
    selectTrack: (no: number) => goTo({ ...position, trackNo: no }),
    moveTrack: (offset: number) => goTo({ ...position, trackNo: wrapTrack(trackNo, offset, total) })
  };
}

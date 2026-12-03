import { sokutan } from './books';
import type { Book, BookId, TrackPosition } from './types';

export const books: Book[] = sokutan;

export const isBookId = (value: unknown): value is BookId => books.some((b) => b.id === value);

export const getBook = (id: BookId): Book => books.find((b) => b.id === id) ?? books[0];

export const getAudio = (book: Book, audioId: number) => book.audios[audioId] ?? book.audios[0];

export const getTrackTitle = (book: Book, trackNo: number) => book.sections[trackNo - 1] ?? '';

export const getTrackUrl = (book: Book, audioId: number, trackNo: number) => getAudio(book, audioId).url.replaceAll('{0}', trackNo.toString().padStart(2, '0'));

export const isSameTrack = (a: TrackPosition, b: TrackPosition) => a.bookId === b.bookId && a.audioId === b.audioId && a.trackNo === b.trackNo;

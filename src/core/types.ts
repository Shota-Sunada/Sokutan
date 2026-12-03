export type BookId = 'sokutan_nyumon' | 'sokutan_hisshu' | 'sokutan_jokyu';

export type AudioSource = {
  name: string;
  /** `{0}` is replaced with the two-digit track number. */
  url: string;
};

export type Book = {
  id: BookId;
  title: string;
  audios: AudioSource[];
  /** Section titles in track order (track 1 = index 0). */
  sections: string[];
};

export type RepeatMode = 'off' | 'one' | 'all' | 'custom';

export type RepeatRange = { start: number; end: number };

/** A track in a specific book and audio type. `trackNo` 0 means "no track selected". */
export type TrackPosition = {
  bookId: BookId;
  audioId: number;
  trackNo: number;
};

export type HistoryEntry = TrackPosition & {
  bookName: string;
  audioName: string;
  trackName: string;
};

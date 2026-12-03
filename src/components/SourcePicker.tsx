import { NativeSelect, Stack } from '@mantine/core';
import { books } from '../core/library';
import type { Book, BookId } from '../core/types';
import { Panel } from './Panel';

type Props = {
  book: Book;
  audioId: number;
  onBookChange: (id: BookId) => void;
  onAudioChange: (id: number) => void;
};

const bookOptions = books.map((b) => ({ value: b.id, label: b.title }));

/** Book and audio-type selects. Native selects give the OS picker on phones. */
export function SourcePicker({ book, audioId, onBookChange, onAudioChange }: Props) {
  return (
    <Panel>
      <Stack gap="sm">
        <NativeSelect size="md" label="教材" data={bookOptions} value={book.id} onChange={(e) => onBookChange(e.currentTarget.value as BookId)} />
        <NativeSelect size="md" label="音声" data={book.audios.map((a, i) => ({ value: `${i}`, label: a.name }))} value={`${audioId}`} onChange={(e) => onAudioChange(Number(e.currentTarget.value))} />
      </Stack>
    </Panel>
  );
}

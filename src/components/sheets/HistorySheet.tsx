import { Button, NavLink, Stack, Text } from '@mantine/core';
import { IoTimeOutline, IoTrashOutline } from 'react-icons/io5';
import type { HistoryEntry } from '../../core/types';
import { Sheet } from './Sheet';

type Props = {
  opened: boolean;
  onClose: () => void;
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
};

export function HistorySheet({ opened, onClose, history, onSelect, onClear }: Props) {
  return (
    <Sheet opened={opened} onClose={onClose} title="再生履歴">
      {history.length === 0 ? (
        <Stack align="center" gap="xs" py="xl" c="dimmed">
          <IoTimeOutline size={40} />
          <Text size="sm">再生履歴はありません</Text>
        </Stack>
      ) : (
        <>
          {history.map((entry) => (
            <NavLink
              key={`${entry.bookId}-${entry.audioId}-${entry.trackNo}`}
              label={entry.trackName}
              description={`${entry.bookName}・${entry.audioName}`}
              onClick={() => onSelect(entry)}
              py="sm"
              styles={{ root: { borderRadius: 'var(--mantine-radius-md)' }, label: { fontSize: 'var(--mantine-font-size-md)' } }}
            />
          ))}
          <Button variant="subtle" color="red" fullWidth mt="sm" leftSection={<IoTrashOutline />} onClick={onClear}>
            履歴をすべて消去
          </Button>
        </>
      )}
    </Sheet>
  );
}

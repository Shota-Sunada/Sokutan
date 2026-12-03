import { NavLink, ThemeIcon } from '@mantine/core';
import { IoMusicalNotes } from 'react-icons/io5';
import { Sheet } from './Sheet';

type Props = {
  opened: boolean;
  onClose: () => void;
  sections: string[];
  current: number;
  onSelect: (trackNo: number) => void;
};

export function TrackSheet({ opened, onClose, sections, current, onSelect }: Props) {
  return (
    <Sheet opened={opened} onClose={onClose} title="トラックを選択">
      {sections.map((title, i) => {
        const no = i + 1;
        const active = no === current;
        return (
          <NavLink
            key={no}
            // The sheet focuses this on open, which also scrolls it into view.
            data-autofocus={active || undefined}
            active={active}
            label={title}
            onClick={() => onSelect(no)}
            styles={{ root: { borderRadius: 'var(--mantine-radius-md)' }, label: { fontSize: 'var(--mantine-font-size-md)' } }}
            py="sm"
            leftSection={
              <ThemeIcon variant={active ? 'filled' : 'light'} color={active ? undefined : 'gray'} radius="xl" size={32}>
                {active ? <IoMusicalNotes size={16} /> : <span style={{ fontSize: 13, fontWeight: 700 }}>{no}</span>}
              </ThemeIcon>
            }
          />
        );
      })}
    </Sheet>
  );
}

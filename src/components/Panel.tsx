import type { ReactNode } from 'react';
import { Group, Paper, Text } from '@mantine/core';

type Props = {
  title?: ReactNode;
  /** Shown at the right end of the title row. */
  aside?: ReactNode;
  children: ReactNode;
};

/** The bordered card used for every section of the page. */
export function Panel({ title, aside, children }: Props) {
  return (
    <Paper withBorder p="md" radius="lg">
      {title && (
        <Group justify="space-between" align="baseline" mb="sm">
          <Text fw={500}>{title}</Text>
          {aside}
        </Group>
      )}
      {children}
    </Paper>
  );
}

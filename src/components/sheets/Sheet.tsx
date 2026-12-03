import type { ReactNode } from 'react';
import { Drawer, Modal, ScrollArea } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';

type Props = {
  opened: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
};

/** Bottom drawer on phones, centered modal on wider screens. */
export function Sheet({ opened, onClose, title, children }: Props) {
  const isMobile = useMediaQuery('(max-width: 48em)', true);

  if (isMobile) {
    return (
      <Drawer opened={opened} onClose={onClose} title={title} position="bottom" size="85%" radius="lg" styles={{ title: { fontWeight: 700 } }}>
        {children}
      </Drawer>
    );
  }

  return (
    <Modal opened={opened} onClose={onClose} title={title} centered size="lg" radius="lg" scrollAreaComponent={ScrollArea.Autosize} styles={{ title: { fontWeight: 700 } }}>
      {children}
    </Modal>
  );
}

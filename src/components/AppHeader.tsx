import { ActionIcon, Button, Group, Title } from '@mantine/core';
import { IoHelpCircleOutline, IoTimeOutline } from 'react-icons/io5';
import { ColorSchemeMenu } from './ColorSchemeMenu';

type Props = {
  onOpenHistory: () => void;
  onOpenHelp: () => void;
};

export function AppHeader({ onOpenHistory, onOpenHelp }: Props) {
  return (
    <Group h="100%" maw={560} mx="auto" px="md" justify="space-between" wrap="nowrap">
      <Title order={4}>速単プレイヤー</Title>
      <Group gap={2}>
        <Button variant="subtle" color="gray" size="compact-md" h={34} radius="xl" px="xs" leftSection={<IoTimeOutline size={20} />} onClick={onOpenHistory}>
          履歴
        </Button>
        <ColorSchemeMenu />
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" onClick={onOpenHelp} aria-label="ヘルプ">
          <IoHelpCircleOutline size={22} />
        </ActionIcon>
      </Group>
    </Group>
  );
}

import type { ReactNode } from 'react';
import { Box, Button, Group, Image, List, Modal, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IoAddCircleOutline, IoExpandOutline, IoPhonePortraitOutline, IoSettingsOutline, IoShareOutline } from 'react-icons/io5';
import type { InstallMethod } from '../hooks/useInstallPrompt';

type Props = {
  opened: boolean;
  method: InstallMethod;
  /** Opened by the app itself (shows "あとで" / "今後表示しない") rather than from the help. */
  suggested: boolean;
  onInstall: () => void;
  onClose: () => void;
  onLater: () => void;
  onNever: () => void;
};

const BENEFITS: { icon: ReactNode; text: string }[] = [
  { icon: <IoPhonePortraitOutline />, text: 'ホーム画面からワンタップで開けます' },
  { icon: <IoExpandOutline />, text: 'アドレスバーのない全画面で、プレイヤーを広く使えます' },
  { icon: <IoSettingsOutline />, text: '再生速度や履歴などの設定はそのまま引き継がれます' }
];

function Steps({ method }: { method: Exclude<InstallMethod, 'prompt'> }) {
  if (method === 'ios') {
    return (
      <List type="ordered" spacing={6} size="sm" ta="left">
        <List.Item>
          共有ボタン
          <Box component="span" mx={4} style={{ verticalAlign: '-0.15em' }}>
            <IoShareOutline />
          </Box>
          をタップします（iPhone は画面下、iPad は右上）。
        </List.Item>
        <List.Item>メニューから「ホーム画面に追加」を選びます。</List.Item>
        <List.Item>右上の「追加」をタップします。</List.Item>
      </List>
    );
  }
  return <Text size="sm">ブラウザのメニューから「アプリをインストール」または「ホーム画面に追加」を選んでください。ブラウザによっては対応していないことがあります。</Text>;
}

/** Suggests adding the app to the home screen (PWA install). */
export function InstallPrompt({ opened, method, suggested, onInstall, onClose, onLater, onNever }: Props) {
  return (
    <Modal opened={opened} onClose={suggested ? onLater : onClose} centered radius="lg" size="sm" withCloseButton={false} padding="xl">
      <Stack align="center" gap="md" ta="center">
        <Image src={`${import.meta.env.BASE_URL}icons/icon-192.png`} alt="" w={72} h={72} />
        <Title order={3}>アプリとして使いましょう</Title>
        <Text c="dimmed" size="sm">
          速単プレイヤーはホーム画面に追加して、アプリのように使えます。
        </Text>

        <Stack gap={8} w="100%">
          {BENEFITS.map((b) => (
            <Group key={b.text} gap="sm" wrap="nowrap" ta="left">
              <ThemeIcon variant="light" radius="xl" size="md">
                {b.icon}
              </ThemeIcon>
              <Text size="sm">{b.text}</Text>
            </Group>
          ))}
        </Stack>

        {method !== 'prompt' && (
          <Box w="100%" p="sm" bg="var(--mantine-color-default-hover)" style={{ borderRadius: 'var(--mantine-radius-md)' }}>
            <Steps method={method} />
          </Box>
        )}

        <Stack w="100%" gap={6} mt="xs">
          {method === 'prompt' ? (
            <Button leftSection={<IoAddCircleOutline size={18} />} onClick={onInstall} data-autofocus>
              インストール
            </Button>
          ) : null}
          {suggested ? (
            <>
              <Button variant={method === 'prompt' ? 'default' : 'filled'} onClick={onLater} data-autofocus={method !== 'prompt' || undefined}>
                {method === 'prompt' ? 'あとで' : 'わかりました'}
              </Button>
              <Button variant="subtle" color="gray" size="xs" onClick={onNever}>
                今後表示しない
              </Button>
            </>
          ) : (
            <Button variant="default" onClick={onClose}>
              閉じる
            </Button>
          )}
        </Stack>
      </Stack>
    </Modal>
  );
}

import { useState } from 'react';
import type { ReactNode } from 'react';
import { Box, Button, Group, Modal, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IoBookOutline, IoCheckmarkCircleOutline, IoHeadsetOutline, IoListOutline, IoPlayCircleOutline, IoRepeat } from 'react-icons/io5';
import { SKIP_SECONDS } from '../core/config';
import { REPEAT_LABELS } from '../core/playlist';

type Step = { icon: ReactNode; title: string; body: string };

const STEPS: Step[] = [
  {
    icon: <IoHeadsetOutline />,
    title: '速単プレイヤーへようこそ',
    body: '『速読英単語』の音声を、スマートフォンでかんたんに聴けるプレイヤーです。使い方を30秒で紹介します。'
  },
  {
    icon: <IoBookOutline />,
    title: '教材と音声を選ぶ',
    body: '画面上部の「教材」で使っている本を、「音声」で英文・単語・例文などの種類を選びます。'
  },
  {
    icon: <IoListOutline />,
    title: 'トラックを選ぶ',
    body: '「トラックを選択」をタップすると英文の一覧が開きます。聴きたいものを選ぶと、すぐに再生が始まります。'
  },
  {
    icon: <IoPlayCircleOutline />,
    title: 'プレイヤーで操作',
    body: `画面下のプレイヤーで再生・一時停止、前後のトラックへの移動、${SKIP_SECONDS}秒戻し・送りができます。バーをドラッグすれば好きな位置へ移動できます。`
  },
  {
    icon: <IoRepeat />,
    title: '速度とリピート',
    body: `再生速度はスライダーやボタンで変えられます。リピートでは「${REPEAT_LABELS.one}」「${REPEAT_LABELS.all}」「${REPEAT_LABELS.custom}」から選べます。`
  },
  {
    icon: <IoCheckmarkCircleOutline />,
    title: '準備完了！',
    body: '使い方は、右上の「？」からいつでも確認できます。さっそくトラックを選んでみましょう。'
  }
];

type Props = {
  opened: boolean;
  onClose: () => void;
};

/** Short step-by-step introduction shown on the first visit. */
export function Tutorial({ opened, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;

  const close = () => {
    onClose();
    setIndex(0);
  };

  return (
    <Modal opened={opened} onClose={close} centered radius="lg" size="sm" withCloseButton={false} padding="xl">
      <Stack align="center" gap="md" ta="center">
        <ThemeIcon size={72} radius="xl" variant="light">
          <Box fz={36} display="flex">
            {step.icon}
          </Box>
        </ThemeIcon>
        <Title order={3}>{step.title}</Title>
        <Text c="dimmed" mih={72}>
          {step.body}
        </Text>

        <Group gap={6} aria-label={`${index + 1} / ${STEPS.length}`}>
          {STEPS.map((s, i) => (
            <Box key={s.title} h={8} w={i === index ? 20 : 8} bg={i === index ? 'indigo' : 'var(--mantine-color-default-border)'} style={{ borderRadius: 4, transition: 'width 150ms ease' }} />
          ))}
        </Group>

        <Group w="100%" grow mt="xs">
          {index === 0 ? (
            <Button variant="subtle" color="gray" onClick={close}>
              スキップ
            </Button>
          ) : (
            <Button variant="default" onClick={() => setIndex(index - 1)}>
              戻る
            </Button>
          )}
          <Button onClick={isLast ? close : () => setIndex(index + 1)} data-autofocus>
            {isLast ? 'はじめる' : '次へ'}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}

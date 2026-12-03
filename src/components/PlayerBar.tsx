import { useState } from 'react';
import { ActionIcon, Group, Slider, Stack, Text, UnstyledButton } from '@mantine/core';
import { IoAlertCircleOutline, IoPause, IoPlay, IoPlaySkipBack, IoPlaySkipForward } from 'react-icons/io5';
import { formatTime } from '../core/format';

type Props = {
  hasTrack: boolean;
  trackLabel: string;
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  currentTime: number;
  duration: number;
  skipSeconds: number;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSkip: (delta: number) => void;
  onSeek: (time: number) => void;
  onOpenTracks: () => void;
};

/** Player controls for the fixed footer. */
export function PlayerBar(props: Props) {
  const { hasTrack, trackLabel, isPlaying, isLoading, hasError, currentTime, duration, skipSeconds } = props;
  // While dragging, show the drag position and seek only on release.
  const [dragValue, setDragValue] = useState<number | null>(null);
  const position = dragValue ?? currentTime;

  return (
    <Stack gap={2} maw={560} mx="auto" px="md" pt={6}>
      <UnstyledButton onClick={props.onOpenTracks}>
        {hasError ? (
          <Group gap={4} justify="center" c="red">
            <IoAlertCircleOutline />
            <Text size="sm" fw={500}>
              音声を読み込めませんでした
            </Text>
          </Group>
        ) : (
          <Text size="sm" fw={500} ta="center" truncate c={hasTrack ? undefined : 'dimmed'}>
            {hasTrack ? trackLabel : 'トラックが選択されていません'}
          </Text>
        )}
      </UnstyledButton>

      <Slider
        mt={6}
        size="sm"
        min={0}
        max={duration || 1}
        step={0.1}
        value={Math.min(position, duration || 1)}
        onChange={setDragValue}
        onChangeEnd={(v) => {
          props.onSeek(v);
          setDragValue(null);
        }}
        label={formatTime}
        disabled={!hasTrack || duration === 0}
        aria-label="再生位置"
      />
      <Group justify="space-between">
        <Text size="xs" c="dimmed" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(position)}
        </Text>
        <Text size="xs" c="dimmed" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(duration)}
        </Text>
      </Group>

      <Group justify="space-between" wrap="nowrap">
        <ActionIcon variant="subtle" color="gray" size={48} radius="xl" onClick={props.onPrev} aria-label="前のトラック">
          <IoPlaySkipBack size={24} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" size={48} radius="xl" onClick={() => props.onSkip(-skipSeconds)} disabled={!hasTrack} aria-label={`${skipSeconds}秒戻る`}>
          <Text fw={700} size="sm">
            −{skipSeconds}s
          </Text>
        </ActionIcon>
        <ActionIcon size={60} radius="xl" onClick={hasTrack ? props.onToggle : props.onOpenTracks} loading={hasTrack && isLoading} aria-label={isPlaying ? '一時停止' : '再生'}>
          {isPlaying ? <IoPause size={30} /> : <IoPlay size={30} style={{ marginLeft: 3 }} />}
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" size={48} radius="xl" onClick={() => props.onSkip(skipSeconds)} disabled={!hasTrack} aria-label={`${skipSeconds}秒進む`}>
          <Text fw={700} size="sm">
            +{skipSeconds}s
          </Text>
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" size={48} radius="xl" onClick={props.onNext} aria-label="次のトラック">
          <IoPlaySkipForward size={24} />
        </ActionIcon>
      </Group>
    </Stack>
  );
}

import { ActionIcon, Button, Group, SimpleGrid, Slider, Text } from '@mantine/core';
import { IoAdd, IoRemove } from 'react-icons/io5';
import { formatRate } from '../core/format';
import { SPEED_MAX, SPEED_MIN, SPEED_PRESETS, SPEED_STEP, clampRate } from '../core/speed';
import { Panel } from './Panel';

type Props = {
  rate: number;
  onChange: (rate: number) => void;
};

export function SpeedControl({ rate, onChange }: Props) {
  const rateLabel = (
    <Text fw={700} size="xl" c="indigo" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {formatRate(rate)}
    </Text>
  );

  return (
    <Panel title="再生速度" aside={rateLabel}>
      <Group wrap="nowrap" gap="md">
        <ActionIcon variant="light" color="gray" size="lg" radius="xl" onClick={() => onChange(clampRate(rate - SPEED_STEP))} disabled={rate <= SPEED_MIN} aria-label="遅くする">
          <IoRemove size={18} />
        </ActionIcon>
        <Slider flex={1} min={SPEED_MIN} max={SPEED_MAX} step={SPEED_STEP} value={rate} onChange={(v) => onChange(clampRate(v))} label={formatRate} thumbSize={20} aria-label="再生速度" />
        <ActionIcon variant="light" color="gray" size="lg" radius="xl" onClick={() => onChange(clampRate(rate + SPEED_STEP))} disabled={rate >= SPEED_MAX} aria-label="速くする">
          <IoAdd size={18} />
        </ActionIcon>
      </Group>

      <SimpleGrid cols={SPEED_PRESETS.length} spacing="xs" mt="md">
        {SPEED_PRESETS.map((preset) => (
          <Button key={preset} size="compact-sm" radius="xl" variant={rate === preset ? 'filled' : 'light'} color={rate === preset ? undefined : 'gray'} onClick={() => onChange(preset)}>
            {formatRate(preset)}
          </Button>
        ))}
      </SimpleGrid>
    </Panel>
  );
}

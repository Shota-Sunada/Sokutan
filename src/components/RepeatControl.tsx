import { Group, NativeSelect, SegmentedControl, Text } from '@mantine/core';
import type { RepeatMode, RepeatRange } from '../core/types';
import { REPEAT_LABELS, REPEAT_MODES } from '../core/playlist';
import { Panel } from './Panel';

const MODE_OPTIONS = REPEAT_MODES.map((value) => ({ value, label: REPEAT_LABELS[value] }));

type Props = {
  mode: RepeatMode;
  onModeChange: (mode: RepeatMode) => void;
  range: RepeatRange;
  total: number;
  onRangeChange: (range: RepeatRange) => void;
};

export function RepeatControl({ mode, onModeChange, range, total, onRangeChange }: Props) {
  const numbers = Array.from({ length: total }, (_, i) => ({ value: `${i + 1}`, label: `No.${i + 1}` }));

  return (
    <Panel title="リピート">
      <SegmentedControl
        w="100%"
        radius="md"
        value={mode}
        onChange={(v) => onModeChange(v as RepeatMode)}
        data={MODE_OPTIONS}
        // Size each option to its label so the long one does not wrap.
        styles={{ control: { flex: '1 1 auto' }, label: { paddingInline: 6, paddingBlock: 8 } }}
      />

      {mode === 'custom' && (
        <Group wrap="nowrap" gap="xs" mt="sm">
          <NativeSelect flex={1} size="md" data={numbers} value={`${range.start}`} onChange={(e) => onRangeChange({ ...range, start: Number(e.currentTarget.value) })} aria-label="開始トラック" />
          <Text c="dimmed">〜</Text>
          <NativeSelect flex={1} size="md" data={numbers} value={`${range.end}`} onChange={(e) => onRangeChange({ ...range, end: Number(e.currentTarget.value) })} aria-label="終了トラック" />
        </Group>
      )}
    </Panel>
  );
}

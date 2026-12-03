import { Box, Group, Paper, Text, ThemeIcon, UnstyledButton } from '@mantine/core';
import { IoChevronForward, IoList } from 'react-icons/io5';

type Props = {
  trackNo: number;
  trackTitle: string;
  total: number;
  onClick: () => void;
};

/** Current track; tapping it opens the track list. */
export function NowPlayingCard({ trackNo, trackTitle, total, onClick }: Props) {
  const hasTrack = trackNo > 0;

  return (
    <UnstyledButton onClick={onClick} w="100%">
      <Paper withBorder radius="lg" p="md">
        <Group wrap="nowrap">
          <ThemeIcon size={52} radius="md" variant={hasTrack ? 'filled' : 'light'} color={hasTrack ? undefined : 'gray'}>
            {hasTrack ? (
              <Text fw={700} size="lg" c="white">
                {trackNo}
              </Text>
            ) : (
              <IoList size={26} />
            )}
          </ThemeIcon>
          <Box flex={1} miw={0}>
            {hasTrack ? (
              <>
                <Text size="xs" fw={600} c="indigo">
                  No.{trackNo} / {total}
                </Text>
                <Text fw={700} size="lg" lh={1.35}>
                  {trackTitle}
                </Text>
              </>
            ) : (
              <>
                <Text fw={700} size="lg">
                  トラックを選択
                </Text>
                <Text size="sm" c="dimmed">
                  全{total}トラック
                </Text>
              </>
            )}
          </Box>
          <IoChevronForward size={20} color="var(--mantine-color-dimmed)" />
        </Group>
      </Paper>
    </UnstyledButton>
  );
}

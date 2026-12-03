import { Anchor, Text } from '@mantine/core';
import { ZKAI_URL } from '../core/config';

export function Notice() {
  return (
    <Text size="xs" c="dimmed" ta="center" mt="md" lh={1.7}>
      このウェブサイトは、非営利及び教育目的で作成されました。
      <br />
      全ての音声データの権利は
      <Anchor href={ZKAI_URL} target="_blank" rel="noreferrer" inherit mx={2}>
        Z会
      </Anchor>
      に帰属します。
    </Text>
  );
}

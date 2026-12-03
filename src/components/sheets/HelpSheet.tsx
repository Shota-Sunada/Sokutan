import type { ReactNode } from 'react';
import { Accordion, Anchor, Button, Kbd, List, Stack, Text, ThemeIcon } from '@mantine/core';
import { IoBookOutline, IoContrastOutline, IoInformationCircleOutline, IoKeypadOutline, IoPlayCircleOutline, IoRepeat, IoSchoolOutline, IoSpeedometerOutline, IoTimeOutline } from 'react-icons/io5';
import { REPEAT_LABELS } from '../../core/playlist';
import { SKIP_SECONDS, REPOSITORY_URL, ZKAI_URL, HISTORY_LIMIT } from '../../core/config';
import { SPEED_MAX, SPEED_MIN, SPEED_STEP } from '../../core/speed';
import { Sheet } from './Sheet';

type Props = {
  opened: boolean;
  onClose: () => void;
  onStartTutorial: () => void;
};

type Topic = { value: string; icon: ReactNode; title: string; body: ReactNode };

const TOPICS: Topic[] = [
  {
    value: 'basic',
    icon: <IoBookOutline />,
    title: '基本の使い方',
    body: (
      <List type="ordered" spacing={6} size="sm">
        <List.Item>「教材」で、使っている『速読英単語』を選びます。</List.Item>
        <List.Item>「音声」で、聴きたい音声の種類（英文・単語・例文など）を選びます。</List.Item>
        <List.Item>「トラックを選択」をタップし、一覧から聴きたい英文を選ぶと再生が始まります。</List.Item>
      </List>
    )
  },
  {
    value: 'player',
    icon: <IoPlayCircleOutline />,
    title: 'プレイヤーの操作',
    body: (
      <List spacing={6} size="sm">
        <List.Item>画面下のプレイヤーで、再生・一時停止ができます。</List.Item>
        <List.Item>両端のボタンで前・次のトラックへ移動します。</List.Item>
        <List.Item>
          「−{SKIP_SECONDS}s」「+{SKIP_SECONDS}s」で{SKIP_SECONDS}秒戻す・進めることができます。聞き逃した部分の確認に便利です。
        </List.Item>
        <List.Item>バーをドラッグすると、好きな位置に移動できます。</List.Item>
        <List.Item>プレイヤー上部のトラック名をタップすると、トラック一覧が開きます。</List.Item>
      </List>
    )
  },
  {
    value: 'speed',
    icon: <IoSpeedometerOutline />,
    title: '再生速度',
    body: (
      <Text size="sm">
        {SPEED_MIN}倍〜{SPEED_MAX}倍の間で、{SPEED_STEP}刻みで変えられます。スライダー、「−」「+」ボタン、よく使う速度のボタンから選べます。設定した速度は次回も引き継がれます。
      </Text>
    )
  },
  {
    value: 'repeat',
    icon: <IoRepeat />,
    title: 'リピート',
    body: (
      <List spacing={6} size="sm">
        <List.Item>
          <b>{REPEAT_LABELS.off}</b>：トラックの最後で停止します。
        </List.Item>
        <List.Item>
          <b>{REPEAT_LABELS.one}</b>：同じトラックをくり返し再生します。
        </List.Item>
        <List.Item>
          <b>{REPEAT_LABELS.all}</b>：次のトラックへ自動で進みます。最後のトラックの次は最初に戻ります。
        </List.Item>
        <List.Item>
          <b>{REPEAT_LABELS.custom}</b>：開始と終了のトラック番号を選ぶと、その区間をくり返し再生します。
        </List.Item>
      </List>
    )
  },
  {
    value: 'history',
    icon: <IoTimeOutline />,
    title: '再生履歴',
    body: <Text size="sm">右上の「履歴」ボタンから、最近再生した{HISTORY_LIMIT}件のトラックを開けます。タップするとそのトラックから再生します。履歴はこの端末のブラウザにだけ保存されます。</Text>
  },
  {
    value: 'controls',
    icon: <IoKeypadOutline />,
    title: 'ロック画面・キーボード操作',
    body: (
      <Stack gap="xs">
        <Text size="sm">スマートフォンでは、ロック画面やイヤホンのボタンからも再生・一時停止やトラック移動ができます。</Text>
        <Text size="sm">
          パソコンでは <Kbd>Space</Kbd> で再生・一時停止、<Kbd>←</Kbd> <Kbd>→</Kbd> で{SKIP_SECONDS}秒戻す・進めることができます。
        </Text>
      </Stack>
    )
  },
  {
    value: 'theme',
    icon: <IoContrastOutline />,
    title: '画面の明るさ（テーマ）',
    body: <Text size="sm">右上の太陽・月のアイコンから、アプリのテーマを切り替えられます。</Text>
  },
  {
    value: 'about',
    icon: <IoInformationCircleOutline />,
    title: '音声が再生されないとき・このサイトについて',
    body: (
      <Stack gap="xs">
        <Text size="sm">
          音声は
          <Anchor href={ZKAI_URL} target="_blank" rel="noreferrer" inherit mx={2}>
            Z会
          </Anchor>
          が公開しているファイルを直接読み込んでいます。再生できない場合は、通信環境を確認してから、もう一度トラックを選んでください。
        </Text>
        <Text size="sm">このウェブサイトは、非営利及び教育目的で作成されました。全ての音声データの権利はZ会に帰属します。</Text>
        <Anchor href={REPOSITORY_URL} target="_blank" rel="noreferrer" size="sm">
          ソースコード（GitHub）
        </Anchor>
      </Stack>
    )
  }
];

export function HelpSheet({ opened, onClose, onStartTutorial }: Props) {
  return (
    <Sheet opened={opened} onClose={onClose} title="ヘルプ">
      <Button variant="light" fullWidth leftSection={<IoSchoolOutline size={18} />} onClick={onStartTutorial} mb="sm">
        チュートリアルをもう一度見る
      </Button>
      <Accordion variant="separated" radius="md" defaultValue="basic">
        {TOPICS.map((t) => (
          <Accordion.Item key={t.value} value={t.value}>
            <Accordion.Control
              icon={
                <ThemeIcon variant="light" radius="xl" size="md">
                  {t.icon}
                </ThemeIcon>
              }>
              {t.title}
            </Accordion.Control>
            <Accordion.Panel>
              <Text component="div" size="sm">
                {t.body}
              </Text>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </Sheet>
  );
}

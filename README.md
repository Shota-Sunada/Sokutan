# Sokutan — 英語教材 音声プレイヤー

Z会『速読英単語』シリーズの公式配信音声を、トラック選択・速度変更・リピート付きで聴けるブラウザ用プレイヤーです。

> A small React web app for playing the official audio of the Z-kai _Sokudoku Eitango_ (速読英単語) textbooks, with track selection, playback-speed control, repeat modes and history.

使い方は、アプリ右上の「？」から開けるヘルプで確認できます。初めて開いたときはチュートリアルが表示されます。

## 対応教材

| 教材                        | 音声の種類                                                       |
| --------------------------- | ---------------------------------------------------------------- |
| 速読英単語 入門編 改訂第3版 | 英文（アメリカ英語 / イギリス英語）                              |
| 速読英単語 必修編 改訂第8版 | 英文（米 / 英）、単語（英語のみ / 英→日 / 日→英）、例文（英→日） |
| 速読英単語 上級編 改訂第5版 | 英文（米 / 英）、単語（英→日）、例文（英→日）                    |

音声ファイルはこのリポジトリには含まれておらず、Z会のサーバー（`ex2.zkai.co.jp`）から直接読み込みます。

## 機能

- 教材・音声の種類・トラックの選択（トラックは章タイトル付きの一覧から選択）
- 前後のトラックへの移動、3秒戻し / 3秒送り
- 再生速度の変更（0.25x〜3.0x、0.05刻み。0.8x / 1x / 1.2x / 1.5x のプリセットあり）
- リピート：オフ / 1曲リピート / 全曲 / 範囲指定（例: 5〜12番を繰り返し）
- 再生履歴（直近20件）から再開
- アプリ内ヘルプと、初回表示のチュートリアル（ヘルプからいつでも再表示可）
- ライト / ダーク / システムに合わせる のテーマ切り替え
- ホーム画面に追加してアプリとして使える（PWA）。未インストールのユーザーには、2回目以降の訪問時に追加方法を案内
- バックグラウンド再生（画面オフでも連続再生・範囲指定リピートが次のトラックへ進む）
- ロック画面・通知欄・イヤホンからの操作（Media Session API：再生/一時停止・前後のトラック・シークバー・アートワーク）、PC のキーボード操作（Space / ← / →）
- 最後に選んだ教材・再生速度・リピート設定・履歴・テーマはブラウザの `localStorage` に保存されます

## 開発

必要なもの: Node.js（Vite 8 に対応したバージョン）と npm

```sh
npm install
npm run dev       # 開発サーバーを起動
```

| コマンド          | 内容                                                 |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Vite 開発サーバーを起動                              |
| `npm run build`   | 型チェック (`tsc -b`) と本番ビルド（`dist/` に出力） |
| `npm run preview` | ビルド結果をローカルで確認                           |
| `npm run lint`    | ESLint を実行                                        |
| `npm run format`  | Prettier で全ファイルを整形                          |
| `npm run deploy`  | ビルドして `dist/` を `gh-pages` ブランチへ公開      |

技術スタック: React 19 / TypeScript / Vite / [Mantine](https://mantine.dev/)（UI）/ react-icons。音声再生はブラウザ標準の `<audio>` 要素を使っています。

### ディレクトリ構成

```
public/
├── manifest.webmanifest  # PWA の設定（名前・アイコンなど）
├── sw.js                 # Service Worker（ネットワーク優先。音声はキャッシュしない）
└── icons/                # アプリアイコン
src/
├── App.tsx               # 各フックと画面部品をつなぐだけのルート
├── main.tsx              # エントリーポイント（MantineProvider）
├── theme.ts              # Mantine のテーマ（色・フォントなど）
├── core/                 # React に依存しないデータと純粋関数
│   ├── books.ts          # 教材データ（章タイトル一覧・音声URL）
│   ├── library.ts        # 教材の取得・音声URLの組み立て
│   ├── playlist.ts       # トラック移動・リピートの次トラック計算
│   ├── speed.ts          # 再生速度の範囲・プリセット
│   ├── storage.ts        # localStorage のキーと読み書き
│   ├── config.ts         # スキップ秒数・履歴件数などの定数
│   ├── install.ts        # インストール案内の「あとで」「今後表示しない」
│   ├── format.ts         # 時間・速度の表示形式
│   ├── types.ts          # 型定義
│   └── crown.ts          # CROWN 対応用（未実装）
├── hooks/
│   ├── useAudioPlayer.ts       # <audio> の制御と状態
│   ├── usePlaylist.ts          # 教材・音声・トラックの選択と移動
│   ├── useRepeat.ts            # リピートモードと範囲
│   ├── useHistory.ts           # 再生履歴
│   ├── usePersistentState.ts   # localStorage に保存される useState
│   ├── useMediaSession.ts      # ロック画面・イヤホン操作
│   ├── useKeyboardShortcuts.ts # キーボード操作
│   └── useInstallPrompt.ts     # PWA のインストール可否・インストール実行
└── components/
    ├── AppHeader.tsx, ColorSchemeMenu.tsx, SourcePicker.tsx, NowPlayingCard.tsx,
    ├── SpeedControl.tsx, RepeatControl.tsx, PlayerBar.tsx, Panel.tsx, Notice.tsx
    ├── Tutorial.tsx      # 初回チュートリアル
    ├── InstallPrompt.tsx # ホーム画面への追加案内
    └── sheets/           # トラック一覧・履歴・ヘルプ（スマホは下から、PC はダイアログ）
```

### 教材を追加するには

1. `src/core/types.ts` の `BookId` に新しい ID を追加します。
2. `src/core/books.ts` に `Book` を追加します。`sections` は章タイトルの配列（トラック番号順）、`audios[].url` には音声URLを書き、トラック番号の位置に `{0}` を入れます（2桁ゼロ埋めで置換されます。例: `..._eibun{0}.mp3` → `..._eibun07.mp3`）。

これだけで、教材の選択肢・トラック一覧・履歴などすべてに反映されます。

## クレジット・注意事項

- このウェブサイトは非営利・教育目的で作成されました。**すべての音声データの権利は [Z会](https://www.zkai.co.jp/) に帰属します。**
- 元のプロジェクト: [tau34/Sokutan](https://github.com/tau34/Sokutan)

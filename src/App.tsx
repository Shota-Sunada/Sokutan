import { useCallback, useState } from 'react';
import { AppShell, Stack } from '@mantine/core';
import { SKIP_SECONDS } from './core/config';
import { canSuggestInstall, neverSuggestInstall, snoozeInstall } from './core/install';
import { nextTrackOnEnd } from './core/playlist';
import { clampRate } from './core/speed';
import { readStorage, writeStorage } from './core/storage';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useHistory } from './hooks/useHistory';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useMediaSession } from './hooks/useMediaSession';
import { usePersistentState } from './hooks/usePersistentState';
import { usePlaylist } from './hooks/usePlaylist';
import { useRepeat } from './hooks/useRepeat';
import { AppHeader } from './components/AppHeader';
import { InstallPrompt } from './components/InstallPrompt';
import { NowPlayingCard } from './components/NowPlayingCard';
import { Notice } from './components/Notice';
import { PlayerBar } from './components/PlayerBar';
import { RepeatControl } from './components/RepeatControl';
import { SourcePicker } from './components/SourcePicker';
import { SpeedControl } from './components/SpeedControl';
import { Tutorial } from './components/Tutorial';
import { HelpSheet } from './components/sheets/HelpSheet';
import { HistorySheet } from './components/sheets/HistorySheet';
import { TrackSheet } from './components/sheets/TrackSheet';

type SheetName = 'tracks' | 'history' | 'help';

const loadRate = (raw: string | undefined) => (Number(raw) > 0 ? clampRate(Number(raw)) : 1);

function App() {
  const [rate, setRate] = usePersistentState('playbackRate', loadRate);
  const history = useHistory();
  const player = useAudioPlayer({ playbackRate: rate });
  const playlist = usePlaylist({
    onChange: (position, src) => {
      // Started right here (not in an effect) so that continuous play keeps going with the screen off.
      player.load(src);
      if (src) history.record(position);
    }
  });
  const repeat = useRepeat(playlist.total);

  const { trackNo } = playlist.position;
  const [sheet, setSheet] = useState<SheetName | null>(null);
  const [tutorialOpened, setTutorialOpened] = useState(() => readStorage('tutorialDone') !== '1');
  const closeSheet = useCallback(() => setSheet(null), []);

  // Install suggestion: from the second visit on (not together with the tutorial), unless snoozed or turned off.
  const pwa = useInstallPrompt();
  const [installSuggestible] = useState(() => readStorage('tutorialDone') === '1' && canSuggestInstall());
  const [installState, setInstallState] = useState<'idle' | 'manual' | 'closed'>('idle');
  const installSuggested = installState === 'idle' && installSuggestible && !pwa.installed && pwa.method !== 'manual' && !tutorialOpened && !sheet;
  const installOpened = installSuggested || installState === 'manual';

  // Runs inside the audio element's `ended` event, so the next track starts even in the background.
  function handleEnded() {
    const next = nextTrackOnEnd(repeat.mode, repeat.range, trackNo, playlist.total);
    if (next !== null) playlist.selectTrack(next);
  }

  function closeTutorial() {
    setTutorialOpened(false);
    writeStorage('tutorialDone', '1');
  }

  async function handleInstall() {
    const suggested = installState !== 'manual';
    setInstallState('closed');
    const accepted = await pwa.install();
    if (!accepted && suggested) snoozeInstall();
  }

  useMediaSession(playlist.hasTrack ? { title: `${trackNo}. ${playlist.trackTitle}`, artist: playlist.audioName, album: playlist.book.title } : null, player.isPlaying, {
    play: player.play,
    pause: player.pause,
    previous: () => playlist.moveTrack(-1),
    next: () => playlist.moveTrack(1),
    skip: (offset, direction) => player.skip((offset ?? SKIP_SECONDS) * direction),
    seekTo: player.seek
  });

  useKeyboardShortcuts(playlist.hasTrack && !sheet && !tutorialOpened && !installOpened, {
    toggle: player.toggle,
    back: () => player.skip(-SKIP_SECONDS),
    forward: () => player.skip(SKIP_SECONDS)
  });

  return (
    <AppShell header={{ height: 56 }} footer={{ height: 'calc(160px + env(safe-area-inset-bottom))' }} padding="md">
      <AppShell.Header>
        <AppHeader onOpenHistory={() => setSheet('history')} onOpenHelp={() => setSheet('help')} />
      </AppShell.Header>

      <AppShell.Main>
        <Stack maw={560} mx="auto" gap="sm">
          <SourcePicker book={playlist.book} audioId={playlist.position.audioId} onBookChange={playlist.selectBook} onAudioChange={playlist.selectAudio} />
          <NowPlayingCard trackNo={trackNo} trackTitle={playlist.trackTitle} total={playlist.total} onClick={() => setSheet('tracks')} />
          <SpeedControl rate={rate} onChange={setRate} />
          <RepeatControl mode={repeat.mode} onModeChange={repeat.setMode} range={repeat.range} total={playlist.total} onRangeChange={repeat.setRange} />
          <Notice />
        </Stack>
      </AppShell.Main>

      <AppShell.Footer>
        <PlayerBar
          hasTrack={playlist.hasTrack}
          trackLabel={`${trackNo}. ${playlist.trackTitle}`}
          isPlaying={player.isPlaying}
          isLoading={player.isLoading}
          hasError={player.hasError}
          currentTime={player.currentTime}
          duration={player.duration}
          skipSeconds={SKIP_SECONDS}
          onToggle={player.toggle}
          onPrev={() => playlist.moveTrack(-1)}
          onNext={() => playlist.moveTrack(1)}
          onSkip={player.skip}
          onSeek={player.seek}
          onOpenTracks={() => setSheet('tracks')}
        />
      </AppShell.Footer>

      {/* 'one' repeat uses the native loop; other modes are handled in handleEnded. */}
      <audio {...player.bind} loop={repeat.mode === 'one'} onEnded={handleEnded} />

      <TrackSheet
        opened={sheet === 'tracks'}
        onClose={closeSheet}
        sections={playlist.book.sections}
        current={trackNo}
        onSelect={(no) => {
          closeSheet();
          // Tapping the current track just resumes it.
          if (no === trackNo) player.play();
          else playlist.selectTrack(no);
        }}
      />

      <HistorySheet
        opened={sheet === 'history'}
        onClose={closeSheet}
        history={history.entries}
        onClear={history.clear}
        onSelect={(entry) => {
          closeSheet();
          playlist.goTo(entry);
        }}
      />

      <HelpSheet
        opened={sheet === 'help'}
        onClose={closeSheet}
        onStartTutorial={() => {
          closeSheet();
          setTutorialOpened(true);
        }}
        onShowInstall={
          pwa.installed
            ? undefined
            : () => {
                closeSheet();
                setInstallState('manual');
              }
        }
      />

      <Tutorial opened={tutorialOpened} onClose={closeTutorial} />

      <InstallPrompt
        opened={installOpened}
        method={pwa.method}
        suggested={installState !== 'manual'}
        onInstall={handleInstall}
        onClose={() => setInstallState('closed')}
        onLater={() => {
          snoozeInstall();
          setInstallState('closed');
        }}
        onNever={() => {
          neverSuggestInstall();
          setInstallState('closed');
        }}
      />
    </AppShell>
  );
}

export default App;

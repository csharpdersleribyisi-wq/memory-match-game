import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Eye, EyeOff, Pause, RotateCcw, Volume2, VolumeX, X, Info, Flame } from 'lucide-react';
import type {
  BoardMode,
  DeckCard,
  GameState,
  MatchedStyle,
  RecordsByMode,
  TableNotice,
} from './types';
import { BOARD_MODES, buildShuffledDeck } from './data/deck';
import { tabletopAudio } from './utils/sound';
import {
  formatDuration,
  loadPreferences,
  loadRecords,
  savePreferences,
  updateRecordForWin,
} from './utils/storage';
import { TopBar } from './components/TopBar';
import { TitleMenu } from './components/TitleMenu';
import { MemoryCard } from './components/MemoryCard';
import { PauseModal, RulesModal, VictoryModal } from './components/Modals';

const MISMATCH_FLIP_DELAY_MS = 680;
const MATCH_SETTLE_DELAY_MS = 440;
const BASE_PAIR_POINTS = 100;
const MAX_COMBO_MULTIPLIER = 5;
const COMBO_WINDOW_MS = 6500;
const COMBO_TICK_MS = 50;

export default function App() {
  const initialPrefs = useRef(loadPreferences()).current;

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [mode, setMode] = useState<BoardMode>(initialPrefs.lastMode);
  const [matchedStyle, setMatchedStyle] = useState<MatchedStyle>(initialPrefs.matchedStyle);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initialPrefs.soundEnabled);
  const [records, setRecords] = useState<RecordsByMode>(() => loadRecords());

  // Active game board state
  const [deck, setDeck] = useState<DeckCard[]>(() => buildShuffledDeck(initialPrefs.lastMode));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [mismatchIndices, setMismatchIndices] = useState<number[]>([]);
  const [justMatchedIndices, setJustMatchedIndices] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  const [matchedPairs, setMatchedPairs] = useState(0);
  const [points, setPoints] = useState(0);
  const [comboBonusPoints, setComboBonusPoints] = useState(0);
  const [moves, setMoves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [comboCount, setComboCount] = useState(0);
  const [comboRemainingMs, setComboRemainingMs] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);

  const [isNewBestScore, setIsNewBestScore] = useState(false);
  const [isNewBestTime, setIsNewBestTime] = useState(false);
  const [isNewFewestMoves, setIsNewFewestMoves] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const [notice, setNotice] = useState<TableNotice>({
    id: 0,
    message: 'Flip any two cards to find a matching pair.',
    tone: 'neutral',
  });

  const pendingTimersRef = useRef<number[]>([]);
  const cardButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  // Sync audio & preferences to localStorage
  useEffect(() => {
    tabletopAudio.setEnabled(soundEnabled);
    savePreferences({ soundEnabled, matchedStyle, lastMode: mode });
  }, [soundEnabled, matchedStyle, mode]);

  const clearPendingTimers = useCallback(() => {
    pendingTimersRef.current.forEach((id) => window.clearTimeout(id));
    pendingTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  // Game clock — runs only while actively playing, after first card flip, before victory, and while Rules modal is closed
  useEffect(() => {
    const isBoardCleared = matchedPairs >= BOARD_MODES[mode].pairs;
    if (gameState !== 'PLAYING' || !timerStarted || showRules || isBoardCleared) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [gameState, timerStarted, showRules, matchedPairs, mode]);

  // Progressive combo countdown — pauses automatically during Pause, Rules modal, and card-settle locks
  const isComboRunning = comboRemainingMs > 0;
  useEffect(() => {
    const isBoardCleared = matchedPairs >= BOARD_MODES[mode].pairs;
    if (
      gameState !== 'PLAYING' ||
      showRules ||
      isChecking ||
      !isComboRunning ||
      isBoardCleared
    ) {
      return;
    }

    let lastTick = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const delta = now - lastTick;
      lastTick = now;
      setComboRemainingMs((prev) => Math.max(0, prev - delta));
    }, COMBO_TICK_MS);

    return () => window.clearInterval(interval);
  }, [gameState, showRules, isChecking, isComboRunning, matchedPairs, mode]);

  // Reset combo count cleanly whenever the combo window expires
  useEffect(() => {
    if (comboRemainingMs === 0 && comboCount !== 0) {
      setComboCount(0);
    }
  }, [comboRemainingMs, comboCount]);

  const pushNotice = useCallback((message: string, tone: TableNotice['tone'], detail?: string) => {
    setNotice({ id: Date.now() + Math.random(), message, tone, detail });
  }, []);

  const startNewDeal = useCallback(
    (targetMode: BoardMode = mode) => {
      clearPendingTimers();
      setMode(targetMode);
      setDeck(buildShuffledDeck(targetMode));
      setFlippedIndices([]);
      setMismatchIndices([]);
      setJustMatchedIndices([]);
      setIsChecking(false);
      setMatchedPairs(0);
      setPoints(0);
      setComboBonusPoints(0);
      setMoves(0);
      setStreak(0);
      setBestRunStreak(0);
      setComboCount(0);
      setComboRemainingMs(0);
      setBestCombo(0);
      setElapsedSeconds(0);
      setTimerStarted(false);
      setIsNewBestScore(false);
      setIsNewBestTime(false);
      setIsNewFewestMoves(false);
      setGameState('PLAYING');
      pushNotice('Fresh deal ready. Flip any two cards to start the clock.', 'neutral');
      tabletopAudio.playDeal();
    },
    [clearPendingTimers, mode, pushNotice]
  );

  const handleSelectModeFromNav = useCallback(
    (nextMode: BoardMode) => {
      if (gameState === 'TITLE_MENU') {
        setMode(nextMode);
      } else {
        startNewDeal(nextMode);
      }
    },
    [gameState, startNewDeal]
  );

  const handleGoHome = useCallback(() => {
    clearPendingTimers();
    setIsChecking(false);
    setFlippedIndices([]);
    setMismatchIndices([]);
    setJustMatchedIndices([]);
    setComboRemainingMs(0);
    setComboCount(0);
    setGameState('TITLE_MENU');
  }, [clearPendingTimers]);

  const handleTogglePause = useCallback(() => {
    setGameState((prev) => {
      if (prev === 'PLAYING') return 'PAUSED';
      if (prev === 'PAUSED') return 'PLAYING';
      return prev;
    });
  }, []);

  // Core card-flip & match check with progressive combo scoring
  const handleCardSelect = useCallback(
    (index: number) => {
      if (gameState !== 'PLAYING' || isChecking) return;
      const card = deck[index];
      if (!card || card.isMatched) return;

      // Classic kubowania rule: clicking the exact same face-up card warns you gently
      if (flippedIndices.length === 1 && flippedIndices[0] === index) {
        pushNotice('You clicked the same image — pick a different card.', 'info');
        tabletopAudio.playMismatch();
        return;
      }

      if (!timerStarted) {
        setTimerStarted(true);
      }

      tabletopAudio.playFlip();
      const nextFlipped = [...flippedIndices, index];
      setFlippedIndices(nextFlipped);

      if (nextFlipped.length < 2) {
        pushNotice(`Turned over ${card.name}. Pick a second card.`, 'neutral');
        return;
      }

      // Two cards selected — evaluate pair
      setIsChecking(true);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = deck[firstIdx];
      const secondCard = deck[secondIdx];
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      if (firstCard.cardId === secondCard.cardId) {
        // MATCH — compute progressive combo multiplier if previous combo timer is still active
        const activeCombo = comboRemainingMs > 0 ? comboCount : 0;
        const nextComboCount = activeCombo + 1;
        const appliedMultiplier = Math.min(nextComboCount, MAX_COMBO_MULTIPLIER);
        const earnedPoints = BASE_PAIR_POINTS * appliedMultiplier;
        const bonusPoints = earnedPoints - BASE_PAIR_POINTS;

        const nextMatchedPairs = matchedPairs + 1;
        const nextPoints = points + earnedPoints;
        const nextComboBonusPoints = comboBonusPoints + bonusPoints;
        const nextStreak = streak + 1;
        const nextBestStreak = Math.max(bestRunStreak, nextStreak);
        const nextBestCombo = Math.max(bestCombo, appliedMultiplier);
        const totalPairs = BOARD_MODES[mode].pairs;

        setMatchedPairs(nextMatchedPairs);
        setPoints(nextPoints);
        setComboBonusPoints(nextComboBonusPoints);
        setStreak(nextStreak);
        setBestRunStreak(nextBestStreak);
        setComboCount(nextComboCount);
        setBestCombo(nextBestCombo);
        setComboRemainingMs(nextMatchedPairs >= totalPairs ? 0 : COMBO_WINDOW_MS);
        setJustMatchedIndices([firstIdx, secondIdx]);
        setDeck((prev) =>
          prev.map((item, idx) =>
            idx === firstIdx || idx === secondIdx ? { ...item, isMatched: true } : item
          )
        );

        tabletopAudio.playMatch(Math.max(nextStreak, appliedMultiplier));

        if (nextMatchedPairs >= totalPairs) {
          pushNotice(
            `Congratulations! You found them all! · ${nextPoints.toLocaleString()} pts`,
            'win',
            bonusPoints > 0 ? `${appliedMultiplier}× Final Combo (+${earnedPoints} pts)` : undefined
          );
          const {
            updated,
            isNewBestScore: bestS,
            isNewBestTime: bestT,
            isNewFewestMoves: bestM,
          } = updateRecordForWin(
            records,
            mode,
            nextPoints,
            elapsedSeconds,
            nextMoves,
            nextBestStreak,
            nextBestCombo
          );
          setRecords(updated);
          setIsNewBestScore(bestS);
          setIsNewBestTime(bestT);
          setIsNewFewestMoves(bestM);

          const winTimer = window.setTimeout(() => {
            setFlippedIndices([]);
            setJustMatchedIndices([]);
            setIsChecking(false);
            setGameState('ROUND_SUMMARY');
            tabletopAudio.playVictory();
          }, 520);
          pendingTimersRef.current.push(winTimer);
        } else {
          const detailText =
            appliedMultiplier >= 2
              ? `+${earnedPoints} pts (${appliedMultiplier}× Combo · +${bonusPoints} bonus)`
              : `+${earnedPoints} pts · Match within ${(COMBO_WINDOW_MS / 1000).toFixed(1)}s for 2×`;
          pushNotice(`You found a match — ${firstCard.name}!`, 'match', detailText);

          const settleTimer = window.setTimeout(() => {
            setFlippedIndices([]);
            setJustMatchedIndices([]);
            setIsChecking(false);
          }, MATCH_SETTLE_DELAY_MS);
          pendingTimersRef.current.push(settleTimer);
        }
      } else {
        // MISMATCH — break active streak & combo multiplier
        const hadActiveCombo = comboCount >= 1 && comboRemainingMs > 0;
        setStreak(0);
        setComboCount(0);
        setComboRemainingMs(0);
        setMismatchIndices([firstIdx, secondIdx]);
        pushNotice(
          'Sorry, try again.',
          'miss',
          `${firstCard.name} and ${secondCard.name} don't match${hadActiveCombo ? ' · Combo reset' : ''}`
        );

        const soundTimer = window.setTimeout(() => {
          tabletopAudio.playMismatch();
        }, 140);
        const flipBackTimer = window.setTimeout(() => {
          setFlippedIndices([]);
          setMismatchIndices([]);
          setIsChecking(false);
        }, MISMATCH_FLIP_DELAY_MS);
        pendingTimersRef.current.push(soundTimer, flipBackTimer);
      }
    },
    [
      bestCombo,
      bestRunStreak,
      comboBonusPoints,
      comboCount,
      comboRemainingMs,
      deck,
      elapsedSeconds,
      flippedIndices,
      gameState,
      isChecking,
      matchedPairs,
      mode,
      moves,
      points,
      pushNotice,
      records,
      streak,
      timerStarted,
    ]
  );

  // Global keyboard shortcuts (R = New Deal, P = Pause, M = Mute, Escape = close rules / resume)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();

      if (key === 'escape') {
        if (showRules) {
          setShowRules(false);
          return;
        }
        if (gameState === 'PAUSED') {
          setGameState('PLAYING');
        }
        return;
      }

      if (showRules) return;

      if (key === 'm') {
        setSoundEnabled((prev) => !prev);
      } else if (key === 'p' && (gameState === 'PLAYING' || gameState === 'PAUSED')) {
        handleTogglePause();
      } else if (key === 'r' && gameState !== 'TITLE_MENU') {
        startNewDeal(mode);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [gameState, handleTogglePause, mode, showRules, startNewDeal]);

  // Arrow-key navigation across grid cells (skips cleared/disabled slots)
  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const cfg = BOARD_MODES[mode];
      const isDesktop = window.innerWidth >= 640;
      const cols = isDesktop ? cfg.colsDesktop : cfg.colsMobile;
      let step = 0;

      if (e.key === 'ArrowRight') step = 1;
      else if (e.key === 'ArrowLeft') step = -1;
      else if (e.key === 'ArrowDown') step = cols;
      else if (e.key === 'ArrowUp') step = -cols;

      if (step !== 0) {
        e.preventDefault();
        const total = deck.length;
        for (let attempt = 1; attempt <= total; attempt++) {
          const candidateIdx = (index + step * attempt + total * cols) % total;
          const target = cardButtonsRef.current[candidateIdx];
          if (target && !target.disabled) {
            target.focus();
            break;
          }
        }
      }
    },
    [deck.length, mode]
  );

  const activeModeCfg = BOARD_MODES[mode];
  const currentRecord = records[mode];
  const accuracy = moves > 0 ? Math.round((matchedPairs / moves) * 100) : 100;

  const isComboActive =
    comboRemainingMs > 0 && comboCount > 0 && matchedPairs < activeModeCfg.pairs;
  const currentMultiplier = isComboActive ? Math.min(comboCount, MAX_COMBO_MULTIPLIER) : 1;
  const nextMultiplier = isComboActive
    ? Math.min(comboCount + 1, MAX_COMBO_MULTIPLIER)
    : 1;
  const nextMatchPoints = BASE_PAIR_POINTS * nextMultiplier;
  const comboProgress = isComboActive ? Math.max(0, Math.min(1, comboRemainingMs / COMBO_WINDOW_MS)) : 0;

  const comboBarColor =
    nextMultiplier >= 5
      ? 'bg-emerald-400'
      : nextMultiplier === 4
        ? 'bg-amber-400'
        : nextMultiplier === 3
          ? 'bg-violet-400'
          : 'bg-sky-400';

  const gridColsClass =
    mode === 'classic'
      ? 'grid-cols-3 sm:grid-cols-4 max-w-[660px]'
      : mode === 'standard'
        ? 'grid-cols-4 max-w-[660px]'
        : 'grid-cols-4 sm:grid-cols-6 max-w-[920px]';

  return (
    <div className="felt-table flex min-h-screen flex-col text-[#FAF6EB]">
      <TopBar
        gameState={gameState}
        mode={mode}
        onGoHome={handleGoHome}
        onSelectMode={handleSelectModeFromNav}
        onOpenRules={() => setShowRules(true)}
        onPrimaryAction={() => startNewDeal(mode)}
      />

      {gameState === 'TITLE_MENU' ? (
        <TitleMenu
          mode={mode}
          matchedStyle={matchedStyle}
          records={records}
          onSelectMode={setMode}
          onChangeMatchedStyle={setMatchedStyle}
          onStartGame={() => startNewDeal(mode)}
        />
      ) : (
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-4 py-5 sm:px-6 sm:py-7">
          {/* Tabletop HUD Strip — clean unboxed tabular metrics + compact functional controls + combo bar */}
          <section
            aria-label="Game status and controls"
            className="flex w-full max-w-[920px] flex-col gap-3 border-b border-white/12 pb-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Unboxed Metadata Metrics with typographic separators */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-mono tabular-nums text-[#D8EAE1]">
                <span>
                  Score{' '}
                  <strong className="text-[#FAF6EB] font-semibold">
                    {points.toLocaleString()}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>
                  Pairs{' '}
                  <strong className="text-[#FAF6EB] font-semibold">
                    {matchedPairs}/{activeModeCfg.pairs}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>
                  Moves <strong className="text-[#FAF6EB] font-semibold">{moves}</strong>
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>
                  Accuracy{' '}
                  <strong className="text-[#FAF6EB] font-semibold">
                    {moves > 0 ? `${accuracy}%` : '--'}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>
                  Time{' '}
                  <strong className="text-[#FAF6EB] font-semibold">
                    {formatDuration(elapsedSeconds)}
                  </strong>
                </span>
                {currentRecord.bestScore !== null && (
                  <>
                    <span aria-hidden="true" className="hidden md:inline text-white/25">
                      ·
                    </span>
                    <span className="hidden md:inline text-[#C8DFD4]/75">
                      Best {currentRecord.bestScore.toLocaleString()}
                    </span>
                  </>
                )}
              </div>

              {/* Functional Tabletop Toolbar Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setMatchedStyle((prev) => (prev === 'clear' ? 'keep' : 'clear'))
                  }
                  title={
                    matchedStyle === 'clear'
                      ? 'Matched cards clear to recessed slots — click to keep face-up'
                      : 'Matched cards stay face-up — click to clear slots'
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-black/22 px-3 py-1.5 text-xs font-medium text-[#D8EAE1] ring-1 ring-white/12 hover:bg-black/35 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  {matchedStyle === 'clear' ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {matchedStyle === 'clear' ? 'Clear Matched' : 'Keep Face-Up'}
                </button>

                <button
                  type="button"
                  onClick={handleTogglePause}
                  aria-label="Pause game"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-black/22 px-3 py-1.5 text-xs font-medium text-[#D8EAE1] ring-1 ring-white/12 hover:bg-black/35 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause
                </button>

                <button
                  type="button"
                  onClick={() => setSoundEnabled((prev) => !prev)}
                  aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  aria-pressed={soundEnabled}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/22 text-[#D8EAE1] ring-1 ring-white/12 hover:bg-black/35 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-[#C8DFD4]/55" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Progressive Combo Multiplier Bar */}
            <div className="flex flex-col gap-1.5 border-t border-white/10 pt-2.5">
              <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-[#D8EAE1]/90">
                  <Flame
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isComboActive ? 'text-amber-300' : 'text-white/35'
                    }`}
                    aria-hidden="true"
                  />
                  {isComboActive ? (
                    <span>
                      <strong className="font-semibold text-white">
                        {currentMultiplier >= MAX_COMBO_MULTIPLIER
                          ? `${MAX_COMBO_MULTIPLIER}× Max Combo`
                          : currentMultiplier >= 2
                            ? `${currentMultiplier}× Combo`
                            : 'Combo Active'}
                      </strong>{' '}
                      <span className="text-[#C8DFD4]/80">
                        · Next match{' '}
                        <strong className="text-amber-200">{nextMultiplier}×</strong> (+
                        {nextMatchPoints} pts)
                      </span>
                    </span>
                  ) : (
                    <span className="text-[#C8DFD4]/75">
                      Combo <strong className="text-[#FAF6EB]">1×</strong> · Match
                      consecutive pairs within {(COMBO_WINDOW_MS / 1000).toFixed(1)}s for up to{' '}
                      {MAX_COMBO_MULTIPLIER}× points
                      {comboBonusPoints > 0
                        ? ` · +${comboBonusPoints.toLocaleString()} bonus earned`
                        : ''}
                    </span>
                  )}
                </span>
                <span
                  className={`shrink-0 font-semibold ${
                    isComboActive ? 'text-amber-200' : 'text-[#C8DFD4]/60'
                  }`}
                >
                  {isComboActive ? `${(comboRemainingMs / 1000).toFixed(1)}s` : '1× Ready'}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Combo multiplier timer"
                aria-valuemin={0}
                aria-valuemax={COMBO_WINDOW_MS}
                aria-valuenow={Math.round(comboRemainingMs)}
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <div
                  style={{ transform: `scaleX(${comboProgress})` }}
                  className={`h-full w-full origin-left rounded-full transition-transform duration-75 ease-linear ${comboBarColor}`}
                />
              </div>
            </div>
          </section>

          {/* Fixed-height Inline Table Notice (replaces jarring window.alert from original repo) */}
          <div
            aria-live="polite"
            className="flex min-h-[42px] w-full max-w-[920px] items-center justify-center py-2 text-center"
          >
            <p
              key={notice.id}
              className={`inline-flex items-center gap-2 text-sm font-medium transition-opacity duration-150 ${
                notice.tone === 'match' || notice.tone === 'win'
                  ? 'text-[#6EE7B7]'
                  : notice.tone === 'miss'
                    ? 'text-[#FCA5A5]'
                    : notice.tone === 'info'
                      ? 'text-[#FDE68A]'
                      : 'text-[#D8EAE1]/85'
              }`}
            >
              {(notice.tone === 'match' || notice.tone === 'win') && (
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              )}
              {notice.tone === 'miss' && (
                <X className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              )}
              {notice.tone === 'info' && (
                <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{notice.message}</span>
              {notice.detail && (
                <span className="hidden sm:inline text-[#C8DFD4]/75 font-normal">
                  · {notice.detail}
                </span>
              )}
            </p>
          </div>

          {/* Mobile Mode Switcher (since nav links collapse on narrow viewports) */}
          <div className="mb-4 flex w-full max-w-[660px] items-center justify-between gap-2 md:hidden">
            <div className="flex items-center gap-1 rounded-lg bg-black/22 p-1 ring-1 ring-white/10">
              {(['classic', 'standard', 'grand'] as BoardMode[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => startNewDeal(key)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    mode === key
                      ? 'bg-[#FAF6EB] text-[#143326]'
                      : 'text-[#D8EAE1]/80'
                  }`}
                >
                  {BOARD_MODES[key].shortLabel}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowRules(true)}
              className="text-xs font-medium text-[#C8DFD4]/85 underline underline-offset-4"
            >
              Rules
            </button>
          </div>

          {/* Main Card Grid */}
          <section
            aria-label={`${activeModeCfg.label} Memory Card Board`}
            className={`grid w-full gap-3 sm:gap-4 ${gridColsClass}`}
          >
            {deck.map((card, index) => (
              <MemoryCard
                key={card.uid}
                card={card}
                index={index}
                isFlipped={flippedIndices.includes(index)}
                isMismatch={mismatchIndices.includes(index)}
                isJustMatched={justMatchedIndices.includes(index)}
                matchedStyle={matchedStyle}
                compact={mode === 'grand'}
                disabled={isChecking || gameState !== 'PLAYING'}
                onSelect={handleCardSelect}
                buttonRef={(el) => {
                  cardButtonsRef.current[index] = el;
                }}
                onKeyDown={handleCardKeyDown}
              />
            ))}
          </section>

          {/* Quiet Tabletop Footer Row */}
          <div className="mt-6 flex w-full max-w-[920px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-[#C8DFD4]/70">
            <span>
              {activeModeCfg.label} · {activeModeCfg.pairs - matchedPairs}{' '}
              {activeModeCfg.pairs - matchedPairs === 1 ? 'pair' : 'pairs'} remaining
            </span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => startNewDeal(mode)}
                className="inline-flex items-center gap-1.5 text-[#D8EAE1]/85 hover:text-white transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reshuffle (R)
              </button>
              <button
                type="button"
                onClick={handleGoHome}
                className="text-[#D8EAE1]/85 hover:text-white transition-colors whitespace-nowrap"
              >
                Title Menu
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Overlays */}
      {gameState === 'PAUSED' && (
        <PauseModal
          elapsedSeconds={elapsedSeconds}
          matchedPairs={matchedPairs}
          totalPairs={activeModeCfg.pairs}
          points={points}
          moves={moves}
          onResume={() => setGameState('PLAYING')}
          onRestart={() => startNewDeal(mode)}
          onBackToMenu={handleGoHome}
        />
      )}

      {gameState === 'ROUND_SUMMARY' && (
        <VictoryModal
          mode={mode}
          matchedPairs={matchedPairs}
          points={points}
          comboBonusPoints={comboBonusPoints}
          moves={moves}
          elapsedSeconds={elapsedSeconds}
          bestStreak={bestRunStreak}
          bestCombo={bestCombo}
          isNewBestScore={isNewBestScore}
          isNewBestTime={isNewBestTime}
          isNewFewestMoves={isNewFewestMoves}
          record={currentRecord}
          onPlayAgain={() => startNewDeal(mode)}
          onBackToMenu={handleGoHome}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
    </div>
  );
}

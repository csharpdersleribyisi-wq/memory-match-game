import type { BoardMode, ModeRecord, RecordsByMode, SavedPreferences } from '../types';

const RECORDS_KEY = 'memory_match_records_v1';
const PREFS_KEY = 'memory_match_prefs_v1';

const EMPTY_RECORD: ModeRecord = {
  bestScore: null,
  bestTimeSeconds: null,
  fewestMoves: null,
  gamesWon: 0,
  bestStreak: 0,
  bestCombo: 0,
};

export function createDefaultRecords(): RecordsByMode {
  return {
    classic: { ...EMPTY_RECORD },
    standard: { ...EMPTY_RECORD },
    grand: { ...EMPTY_RECORD },
  };
}

export function loadRecords(): RecordsByMode {
  if (typeof window === 'undefined') return createDefaultRecords();
  try {
    const raw = window.localStorage.getItem(RECORDS_KEY);
    if (!raw) return createDefaultRecords();
    const parsed = JSON.parse(raw) as Partial<RecordsByMode>;
    return {
      classic: { ...EMPTY_RECORD, ...(parsed.classic ?? {}) },
      standard: { ...EMPTY_RECORD, ...(parsed.standard ?? {}) },
      grand: { ...EMPTY_RECORD, ...(parsed.grand ?? {}) },
    };
  } catch {
    return createDefaultRecords();
  }
}

export function saveRecords(records: RecordsByMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function updateRecordForWin(
  current: RecordsByMode,
  mode: BoardMode,
  points: number,
  timeSeconds: number,
  moves: number,
  maxStreak: number,
  maxCombo: number
): {
  updated: RecordsByMode;
  isNewBestScore: boolean;
  isNewBestTime: boolean;
  isNewFewestMoves: boolean;
} {
  const prev = current[mode];
  const isNewBestScore = prev.bestScore === null || points > prev.bestScore;
  const isNewBestTime = prev.bestTimeSeconds === null || timeSeconds < prev.bestTimeSeconds;
  const isNewFewestMoves = prev.fewestMoves === null || moves < prev.fewestMoves;

  const updated: RecordsByMode = {
    ...current,
    [mode]: {
      bestScore: isNewBestScore ? points : prev.bestScore,
      bestTimeSeconds: isNewBestTime ? timeSeconds : prev.bestTimeSeconds,
      fewestMoves: isNewFewestMoves ? moves : prev.fewestMoves,
      gamesWon: prev.gamesWon + 1,
      bestStreak: Math.max(prev.bestStreak, maxStreak),
      bestCombo: Math.max(prev.bestCombo, maxCombo),
    },
  };

  saveRecords(updated);
  return { updated, isNewBestScore, isNewBestTime, isNewFewestMoves };
}

const DEFAULT_PREFS: SavedPreferences = {
  soundEnabled: true,
  matchedStyle: 'clear',
  lastMode: 'classic',
};

export function loadPreferences(): SavedPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<SavedPreferences>;
    return {
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : DEFAULT_PREFS.soundEnabled,
      matchedStyle: parsed.matchedStyle === 'keep' || parsed.matchedStyle === 'clear' ? parsed.matchedStyle : DEFAULT_PREFS.matchedStyle,
      lastMode:
        parsed.lastMode === 'classic' || parsed.lastMode === 'standard' || parsed.lastMode === 'grand'
          ? parsed.lastMode
          : DEFAULT_PREFS.lastMode,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePreferences(prefs: SavedPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

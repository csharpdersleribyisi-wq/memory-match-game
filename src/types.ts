export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

export type BoardMode = 'classic' | 'standard' | 'grand';

export type MatchedStyle = 'clear' | 'keep';

export interface BoardModeConfig {
  id: BoardMode;
  label: string;
  shortLabel: string;
  pairs: number;
  colsDesktop: number;
  colsMobile: number;
  description: string;
}

export interface CardDefinition {
  id: string;
  name: string;
  suitCode: string;
  imageUrl?: string;
  imageScaleClass?: string;
  accentColor: string;
}

export interface DeckCard {
  uid: string;
  cardId: string;
  name: string;
  suitCode: string;
  imageUrl?: string;
  imageScaleClass?: string;
  accentColor: string;
  isMatched: boolean;
}

export type NoticeTone = 'neutral' | 'match' | 'miss' | 'info' | 'win';

export interface TableNotice {
  id: number;
  message: string;
  detail?: string;
  tone: NoticeTone;
}

export interface ModeRecord {
  bestScore: number | null;
  bestTimeSeconds: number | null;
  fewestMoves: number | null;
  gamesWon: number;
  bestStreak: number;
  bestCombo: number;
}

export type RecordsByMode = Record<BoardMode, ModeRecord>;

export interface SavedPreferences {
  soundEnabled: boolean;
  matchedStyle: MatchedStyle;
  lastMode: BoardMode;
}

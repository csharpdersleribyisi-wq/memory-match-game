import { RotateCcw, Play, Trophy, X } from 'lucide-react';
import type { BoardMode, ModeRecord } from '../types';
import { BOARD_MODES } from '../data/deck';
import { formatDuration } from '../utils/storage';

interface VictoryModalProps {
  mode: BoardMode;
  score: number;
  moves: number;
  elapsedSeconds: number;
  bestStreak: number;
  isNewBestTime: boolean;
  isNewFewestMoves: boolean;
  record: ModeRecord;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export function VictoryModal({
  mode,
  score,
  moves,
  elapsedSeconds,
  bestStreak,
  isNewBestTime,
  isNewFewestMoves,
  record,
  onPlayAgain,
  onBackToMenu,
}: VictoryModalProps) {
  const accuracy = moves > 0 ? Math.round((score / moves) * 100) : 100;
  const modeConfig = BOARD_MODES[mode];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FAF6EB] p-6 sm:p-7 text-[#1C1917] shadow-2xl ring-1 ring-black/15">
        <div className="win-dance-stage" aria-hidden="true">
          <span className="win-dance-label">VICTORY GROOVE</span>
          <svg className="win-dancer" viewBox="0 0 180 132" role="presentation">
            <defs>
              <linearGradient id="danceGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9BB5FF" />
                <stop offset="100%" stopColor="#8C65D8" />
              </linearGradient>
            </defs>
            <ellipse className="dancer-shadow" cx="90" cy="116" rx="43" ry="7" />
            <g className="dancer-body">
              <circle cx="91" cy="25" r="13" fill="#20294B" stroke="url(#danceGlow)" strokeWidth="4" />
              <path d="M79 43 Q91 36 103 43 L110 76 Q92 87 73 76 Z" fill="url(#danceGlow)" stroke="#5366B9" strokeWidth="2" />
              <g className="dancer-arm dancer-arm-left">
                <path d="M79 48 Q58 38 48 20" fill="none" stroke="#20294B" strokeWidth="9" strokeLinecap="round" />
                <path d="M48 20 L36 12" fill="none" stroke="#20294B" strokeWidth="8" strokeLinecap="round" />
                <circle cx="34" cy="10" r="6" fill="#F0B58C" />
              </g>
              <g className="dancer-arm dancer-arm-right">
                <path d="M103 48 Q126 36 137 17" fill="none" stroke="#20294B" strokeWidth="9" strokeLinecap="round" />
                <path d="M137 17 L150 10" fill="none" stroke="#20294B" strokeWidth="8" strokeLinecap="round" />
                <circle cx="153" cy="8" r="6" fill="#F0B58C" />
              </g>
              <g className="dancer-leg dancer-leg-left">
                <path d="M82 77 Q66 91 51 103 L37 105" fill="none" stroke="#20294B" strokeWidth="11" strokeLinecap="round" />
                <path d="M37 105 L24 101" fill="none" stroke="#8C65D8" strokeWidth="9" strokeLinecap="round" />
              </g>
              <g className="dancer-leg dancer-leg-right">
                <path d="M101 77 Q119 91 130 100 L145 92" fill="none" stroke="#20294B" strokeWidth="11" strokeLinecap="round" />
                <path d="M145 92 L158 94" fill="none" stroke="#8C65D8" strokeWidth="9" strokeLinecap="round" />
              </g>
            </g>
            <path className="dance-spark dance-spark-one" d="M22 48 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#F3BD62" />
            <path className="dance-spark dance-spark-two" d="M151 48 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#8D9FFF" />
          </svg>
          <span className="win-dance-caption">You cleared the whole deck!</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F5132]">
              {modeConfig.label} Cleared
              {isNewBestTime || isNewFewestMoves ? ' · New Personal Best' : ''}
            </p>
            <h2
              id="victory-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] [text-wrap:balance]"
            >
              Congratulations! You found them all!
            </h2>
          </div>
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]"
            aria-hidden="true"
          >
            <Trophy className="h-5 w-5" />
          </span>
        </div>

        {/* Clean tabular summary metrics */}
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-stone-200 py-5 font-mono tabular-nums">
          <div>
            <dt className="font-sans text-xs text-stone-500">Time</dt>
            <dd className="mt-0.5 text-xl font-semibold text-[#1C1917]">
              {formatDuration(elapsedSeconds)}
              {isNewBestTime && (
                <span className="ml-1.5 font-sans text-xs font-semibold text-[#0F5132]">
                  Best
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-xs text-stone-500">Moves</dt>
            <dd className="mt-0.5 text-xl font-semibold text-[#1C1917]">
              {moves}
              {isNewFewestMoves && (
                <span className="ml-1.5 font-sans text-xs font-semibold text-[#0F5132]">
                  Best
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-xs text-stone-500">Accuracy</dt>
            <dd className="mt-0.5 text-xl font-semibold text-[#1C1917]">{accuracy}%</dd>
          </div>
          <div>
            <dt className="font-sans text-xs text-stone-500">Best Streak</dt>
            <dd className="mt-0.5 text-xl font-semibold text-[#1C1917]">
              {bestStreak} {bestStreak === 1 ? 'pair' : 'pairs'}
            </dd>
          </div>
        </dl>

        {/* Saved all-time line */}
        <p className="mt-4 text-xs text-stone-500 font-mono tabular-nums">
          Mode Record: {record.bestTimeSeconds !== null ? formatDuration(record.bestTimeSeconds) : '--:--'} ·{' '}
          {record.fewestMoves !== null ? `${record.fewestMoves} moves` : '--'} ·{' '}
          {record.gamesWon} {record.gamesWon === 1 ? 'win' : 'wins'}
        </p>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B91C1C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onBackToMenu}
            className="rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            Change Mode
          </button>
        </div>
      </div>
    </div>
  );
}

interface PauseModalProps {
  elapsedSeconds: number;
  score: number;
  totalPairs: number;
  moves: number;
  onResume: () => void;
  onRestart: () => void;
  onBackToMenu: () => void;
}

export function PauseModal({
  elapsedSeconds,
  score,
  totalPairs,
  moves,
  onResume,
  onRestart,
  onBackToMenu,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061D14]/88 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-sm rounded-2xl bg-[#FAF6EB] p-6 text-[#1C1917] shadow-2xl ring-1 ring-black/15">
        <h2
          id="pause-heading"
          className="font-display text-2xl font-bold tracking-tight text-[#1C1917]"
        >
          Game Paused
        </h2>
        <p className="mt-1.5 text-sm text-stone-600">
          Cards are hidden while the clock is stopped.
        </p>

        <div className="mt-4 flex items-center gap-3 border-y border-stone-200 py-3 font-mono text-xs tabular-nums text-stone-600">
          <span>
            Score <strong className="text-[#1C1917]">{score}/{totalPairs}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Moves <strong className="text-[#1C1917]">{moves}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Time <strong className="text-[#1C1917]">{formatDuration(elapsedSeconds)}</strong>
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F5132] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B3E26] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Resume Game
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRestart}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              New Deal
            </button>
            <button
              type="button"
              onClick={onBackToMenu}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              Title Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface RulesModalProps {
  onClose: () => void;
}

export function RulesModal({ onClose }: RulesModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#FAF6EB] p-6 sm:p-7 text-[#1C1917] shadow-2xl ring-1 ring-black/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="rules-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#1C1917]"
          >
            How to Play
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rules"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-stone-700">
          <li>
            <strong className="text-[#1C1917]">1. Flip two cards per turn.</strong>{' '}
            Click any face-down card to reveal its diner illustration, then pick a second card.
          </li>
          <li>
            <strong className="text-[#1C1917]">2. Match pairs to score.</strong>{' '}
            If both cards match, you earn +1 point and the pair locks in (clearing the slot in Classic Clear mode, or staying revealed if toggled).
          </li>
          <li>
            <strong className="text-[#1C1917]">3. Remember mismatches.</strong>{' '}
            If the two cards differ, they turn face-down again after a brief moment—remember where they sit for future turns.
          </li>
          <li>
            <strong className="text-[#1C1917]">4. Clear the table.</strong>{' '}
            Match every pair to win. Your fastest time and fewest moves for each board size are saved locally in your browser.
          </li>
        </ol>

        <div className="mt-5 border-t border-stone-200 pt-4">
          <h3 className="text-xs font-semibold text-stone-500 mb-2">Keyboard Shortcuts</h3>
          <div className="grid grid-cols-2 gap-2 text-xs text-stone-700">
            <div>
              <kbd className="rounded bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-stone-800">
                Arrow Keys
              </kbd>{' '}
              Move across grid
            </div>
            <div>
              <kbd className="rounded bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-stone-800">
                Enter / Space
              </kbd>{' '}
              Flip focused card
            </div>
            <div>
              <kbd className="rounded bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-stone-800">
                R
              </kbd>{' '}
              New shuffled deal
            </div>
            <div>
              <kbd className="rounded bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-stone-800">
                P
              </kbd>{' '}
              Pause / Resume
            </div>
            <div>
              <kbd className="rounded bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-stone-800">
                M
              </kbd>{' '}
              Toggle sound effects
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3E26] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}

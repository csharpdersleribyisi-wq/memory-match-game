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
          <svg className="win-dancer" viewBox="0 0 240 190" role="presentation">
            <defs>
              <linearGradient id="animeHair" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d9c8ff" />
                <stop offset="48%" stopColor="#8b79e8" />
                <stop offset="100%" stopColor="#5145a8" />
              </linearGradient>
              <linearGradient id="animeJacket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9de7ed" />
                <stop offset="100%" stopColor="#6579d9" />
              </linearGradient>
              <linearGradient id="animeSkin" x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#ffe0c9" />
                <stop offset="100%" stopColor="#eaa98f" />
              </linearGradient>
              <filter id="animeShadow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            <ellipse className="dancer-shadow" cx="120" cy="169" rx="48" ry="8" />
            <g className="dancer-body">
              <g className="anime-ponytail">
                <path d="M139 48 Q177 36 179 73 Q177 101 151 105 Q169 78 139 70Z" fill="url(#animeHair)" stroke="#5145a8" strokeWidth="2.5" />
                <path d="M151 52 Q166 51 169 68" fill="none" stroke="#eee8ff" strokeWidth="3" strokeLinecap="round" opacity=".75" />
              </g>
              <g className="anime-leg dancer-leg dancer-leg-left">
                <path d="M103 126 Q91 143 78 155 L63 159" fill="none" stroke="#e8b39d" strokeWidth="13" strokeLinecap="round" />
                <path d="M103 126 Q91 143 78 155 L63 159" fill="none" stroke="#f8d0b8" strokeWidth="7" strokeLinecap="round" />
                <path d="M61 156 Q46 154 42 163 Q48 170 69 167 L79 163" fill="#f7f7ff" stroke="#5362b7" strokeWidth="2.5" />
                <path d="M47 163 L68 164" stroke="#9ba9ed" strokeWidth="2" />
              </g>
              <g className="anime-leg dancer-leg dancer-leg-right">
                <path d="M133 126 Q148 137 158 149 L174 145" fill="none" stroke="#e8b39d" strokeWidth="13" strokeLinecap="round" />
                <path d="M133 126 Q148 137 158 149 L174 145" fill="none" stroke="#f8d0b8" strokeWidth="7" strokeLinecap="round" />
                <path d="M171 140 Q187 136 193 145 Q190 154 169 154 L158 151" fill="#f7f7ff" stroke="#5362b7" strokeWidth="2.5" />
                <path d="M174 148 L191 147" stroke="#9ba9ed" strokeWidth="2" />
              </g>
              <path d="M99 112 Q117 105 140 114 L143 133 Q120 143 96 132Z" fill="#f3f0ff" stroke="#5145a8" strokeWidth="2.5" />
              <path d="M104 119 L137 122 L134 137 L106 134Z" fill="#8c77e8" opacity=".85" />
              <path d="M101 76 Q119 67 140 77 L150 119 Q122 135 91 119Z" fill="url(#animeJacket)" stroke="#4e5fae" strokeWidth="3" />
              <path d="M119 78 L120 126 M136 82 L144 111" fill="none" stroke="#d9faff" strokeWidth="2.5" opacity=".8" />
              <path d="M99 85 Q86 92 82 110 L92 117 L105 99" fill="none" stroke="#5362b7" strokeWidth="7" opacity=".65" />
              <path d="M106 82 Q120 91 135 82" fill="none" stroke="#e9faff" strokeWidth="3" />
              <g className="dancer-arm dancer-arm-left">
                <path d="M101 84 Q81 72 68 48" fill="none" stroke="#f0b99f" strokeWidth="13" strokeLinecap="round" />
                <path d="M101 84 Q81 72 68 48" fill="none" stroke="#ffe0c9" strokeWidth="7" strokeLinecap="round" />
                <path d="M64 49 Q54 37 50 27" fill="none" stroke="url(#animeJacket)" strokeWidth="14" strokeLinecap="round" />
                <path d="M50 27 Q43 17 47 12 Q55 9 60 18 L65 28" fill="url(#animeSkin)" stroke="#d28f83" strokeWidth="1.5" />
                <path d="M48 13 L42 7 M53 12 L51 4 M58 16 L62 9" stroke="#eeb9a5" strokeWidth="2" strokeLinecap="round" />
              </g>
              <g className="dancer-arm dancer-arm-right">
                <path d="M139 84 Q160 73 171 48" fill="none" stroke="#f0b99f" strokeWidth="13" strokeLinecap="round" />
                <path d="M139 84 Q160 73 171 48" fill="none" stroke="#ffe0c9" strokeWidth="7" strokeLinecap="round" />
                <path d="M171 49 Q181 35 185 24" fill="none" stroke="url(#animeJacket)" strokeWidth="14" strokeLinecap="round" />
                <path d="M184 25 Q188 12 196 13 Q202 17 197 25 L190 34" fill="url(#animeSkin)" stroke="#d28f83" strokeWidth="1.5" />
                <path d="M196 14 L202 8 M190 13 L190 5 M185 17 L180 10" stroke="#eeb9a5" strokeWidth="2" strokeLinecap="round" />
              </g>
              <path d="M100 37 Q100 13 122 12 Q148 12 151 39 L147 67 Q137 83 117 78 Q99 69 100 37Z" fill="url(#animeSkin)" stroke="#c9877e" strokeWidth="2" />
              <path d="M98 43 Q91 13 119 7 Q151 3 158 34 Q158 51 148 61 L145 37 Q133 34 124 22 Q116 39 100 44Z" fill="url(#animeHair)" stroke="#5145a8" strokeWidth="2.5" />
              <path d="M101 37 Q111 43 121 27 Q131 43 145 39 L145 54 Q137 43 128 42 Q117 51 103 48Z" fill="url(#animeHair)" />
              <path d="M105 45 Q111 39 117 45 M132 45 Q138 39 144 45" fill="none" stroke="#493f8f" strokeWidth="2" strokeLinecap="round" />
              <ellipse cx="113" cy="50" rx="4.2" ry="6" fill="#5145a8" />
              <ellipse cx="137" cy="50" rx="4.2" ry="6" fill="#5145a8" />
              <ellipse cx="114" cy="48" rx="1.5" ry="2.2" fill="#fff" />
              <ellipse cx="138" cy="48" rx="1.5" ry="2.2" fill="#fff" />
              <path d="M120 62 Q126 67 132 62" fill="none" stroke="#b65e75" strokeWidth="2" strokeLinecap="round" />
              <path d="M104 58 Q109 62 115 59 M135 59 Q142 62 147 57" fill="none" stroke="#e79b9c" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
              <path d="M101 32 Q90 39 94 59 Q96 75 108 81 Q98 61 105 49Z" fill="url(#animeHair)" />
              <path d="M146 29 Q163 42 154 67 Q150 77 140 81 Q151 60 144 47Z" fill="url(#animeHair)" />
              <path d="M108 17 Q123 7 141 19" fill="none" stroke="#f4efff" strokeWidth="3" strokeLinecap="round" opacity=".75" />
              <path d="M149 24 L157 19 L158 29Z" fill="#ffd477" stroke="#9c73d5" strokeWidth="1.5" />
              <path d="M96 87 Q91 91 87 98" fill="none" stroke="#e8fbff" strokeWidth="3" strokeLinecap="round" />
            </g>
            <path className="dance-spark dance-spark-one" d="M29 59 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z" fill="#f3bd62" />
            <path className="dance-spark dance-spark-two" d="M207 43 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#8d9fff" />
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

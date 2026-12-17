import { RotateCcw, Play, Trophy, X } from 'lucide-react';
import type { BoardMode, ModeRecord } from '../types';
import { BOARD_MODES } from '../data/deck';
import { formatDuration } from '../utils/storage';

interface VictoryModalProps {
  mode: BoardMode;
  matchedPairs: number;
  points: number;
  comboBonusPoints: number;
  moves: number;
  elapsedSeconds: number;
  bestStreak: number;
  bestCombo: number;
  isNewBestScore: boolean;
  isNewBestTime: boolean;
  isNewFewestMoves: boolean;
  record: ModeRecord;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export function VictoryModal({
  mode,
  matchedPairs,
  points,
  comboBonusPoints,
  moves,
  elapsedSeconds,
  bestStreak,
  bestCombo,
  isNewBestScore,
  isNewBestTime,
  isNewFewestMoves,
  record,
  onPlayAgain,
  onBackToMenu,
}: VictoryModalProps) {
  const accuracy = moves > 0 ? Math.round((matchedPairs / moves) * 100) : 100;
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
          <svg className="win-dancer" viewBox="0 0 300 230" role="presentation">
            <defs>
              <linearGradient id="animeHair" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f2dcff"/><stop offset=".28" stopColor="#b19af8"/>
                <stop offset=".68" stopColor="#7561ce"/><stop offset="1" stopColor="#39306f"/>
              </linearGradient>
              <linearGradient id="animeSkin" x1=".15" y1="0" x2=".8" y2="1">
                <stop offset="0" stopColor="#fff0df"/><stop offset=".55" stopColor="#f3c6ad"/><stop offset="1" stopColor="#d99583"/>
              </linearGradient>
              <linearGradient id="animeJacket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#d0fbff"/><stop offset=".42" stopColor="#82c9df"/><stop offset="1" stopColor="#5262ad"/>
              </linearGradient>
              <linearGradient id="animePants" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#454a7e"/><stop offset="1" stopColor="#202747"/>
              </linearGradient>
              <radialGradient id="animeCheek"><stop stopColor="#f08e9f" stopOpacity=".55"/><stop offset="1" stopColor="#f08e9f" stopOpacity="0"/></radialGradient>
              <filter id="characterGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="5"/>
              </filter>
            </defs>
            <ellipse className="dancer-shadow" cx="150" cy="207" rx="66" ry="10" fill="#6b70a8" opacity=".2"/>
            <ellipse cx="150" cy="202" rx="84" ry="5" fill="#fff" opacity=".18"/>
            <g className="dancer-body">
              <g className="anime-ponytail">
                <path d="M171 51 C214 31 231 69 218 111 C211 135 190 147 175 139 C196 115 197 86 171 73Z" fill="url(#animeHair)" stroke="#45377f" strokeWidth="2"/>
                <path d="M184 59 C207 61 212 82 203 105 C198 118 190 127 183 130" fill="none" stroke="#e6d9ff" strokeWidth="3" opacity=".75"/>
                <path d="M194 65 C207 82 201 107 190 119" fill="none" stroke="#7463c8" strokeWidth="2"/>
              </g>
              <g className="anime-leg dancer-leg dancer-leg-left">
                <path d="M127 145 C116 160 103 175 88 184 L70 188" fill="none" stroke="#273052" strokeWidth="23" strokeLinecap="round"/>
                <path d="M127 145 C116 160 103 175 88 184 L70 188" fill="none" stroke="url(#animePants)" strokeWidth="19" strokeLinecap="round"/>
                <path d="M76 179 C62 177 48 182 46 192 C52 199 73 198 89 192 L94 184Z" fill="#f5f4ff" stroke="#434d91" strokeWidth="2.5"/>
                <path d="M51 191 Q68 187 84 190 M61 196 L82 193" fill="none" stroke="#9ba9ed" strokeWidth="2"/>
              </g>
              <g className="anime-leg dancer-leg dancer-leg-right">
                <path d="M163 145 C176 160 190 169 205 176 L224 171" fill="none" stroke="#273052" strokeWidth="23" strokeLinecap="round"/>
                <path d="M163 145 C176 160 190 169 205 176 L224 171" fill="none" stroke="url(#animePants)" strokeWidth="19" strokeLinecap="round"/>
                <path d="M218 164 C235 158 251 164 253 174 C247 183 227 185 208 180 L204 174Z" fill="#f5f4ff" stroke="#434d91" strokeWidth="2.5"/>
                <path d="M216 174 Q234 168 248 173 M220 180 L242 176" fill="none" stroke="#9ba9ed" strokeWidth="2"/>
              </g>
              <path d="M125 132 C139 124 162 125 176 136 L178 155 C162 163 136 161 119 151Z" fill="#eeeaff" stroke="#4d548e" strokeWidth="2.5"/>
              <path d="M128 141 Q150 148 173 140 L172 155 Q150 162 125 152Z" fill="#8274ce"/>
              <path d="M121 86 C137 76 165 77 181 91 L190 139 C169 155 132 155 111 137Z" fill="url(#animeJacket)" stroke="#46538f" strokeWidth="3"/>
              <path d="M149 85 L150 149 M169 88 L180 133" fill="none" stroke="#f0ffff" strokeWidth="2.5" opacity=".85"/>
              <path d="M132 91 Q149 102 170 91" fill="none" stroke="#f7ffff" strokeWidth="3"/>
              <path d="M116 111 L128 118 M178 112 L187 119" stroke="#e8fbff" strokeWidth="2" opacity=".8"/>
              <path d="M144 103 L155 111 L149 119 L139 110Z" fill="#f7d78a" stroke="#7d6dbd" strokeWidth="1.5"/>
              <g className="dancer-arm dancer-arm-left">
                <path d="M123 96 C103 87 88 69 79 48" fill="none" stroke="#d99d8d" strokeWidth="17" strokeLinecap="round"/>
                <path d="M123 96 C103 87 88 69 79 48" fill="none" stroke="url(#animeSkin)" strokeWidth="12" strokeLinecap="round"/>
                <path d="M79 53 C69 39 65 27 60 17" fill="none" stroke="url(#animeJacket)" strokeWidth="17" strokeLinecap="round"/>
                <path d="M60 19 C51 9 53 2 59 1 C66 2 71 13 74 22" fill="url(#animeSkin)" stroke="#ce9585" strokeWidth="1.5"/>
                <path d="M57 3 L53 -3 M63 3 L63 -5 M69 8 L74 1" stroke="#e9b6a5" strokeWidth="2.2" strokeLinecap="round"/>
                <path d="M70 40 L82 35" stroke="#e8fbff" strokeWidth="3" opacity=".8"/>
              </g>
              <g className="dancer-arm dancer-arm-right">
                <path d="M179 96 C199 84 212 67 222 47" fill="none" stroke="#d99d8d" strokeWidth="17" strokeLinecap="round"/>
                <path d="M179 96 C199 84 212 67 222 47" fill="none" stroke="url(#animeSkin)" strokeWidth="12" strokeLinecap="round"/>
                <path d="M222 51 C232 37 238 25 242 14" fill="none" stroke="url(#animeJacket)" strokeWidth="17" strokeLinecap="round"/>
                <path d="M242 16 C248 4 256 1 260 7 C262 14 252 24 247 30" fill="url(#animeSkin)" stroke="#ce9585" strokeWidth="1.5"/>
                <path d="M255 5 L261 -1 M249 5 L251 -3 M243 11 L239 3" stroke="#e9b6a5" strokeWidth="2.2" strokeLinecap="round"/>
                <path d="M215 39 L226 44" stroke="#e8fbff" strokeWidth="3" opacity=".8"/>
              </g>
              <path d="M132 48 C132 25 147 15 164 17 C185 18 195 34 192 58 L187 81 C181 96 165 102 149 93 C135 85 129 67 132 48Z" fill="url(#animeSkin)" stroke="#c8897c" strokeWidth="2"/>
              <path d="M128 57 C119 25 141 7 165 8 C193 8 205 30 197 59 L190 72 C190 51 184 38 172 31 C160 45 145 49 132 49 L136 78 C127 72 126 65 128 57Z" fill="url(#animeHair)" stroke="#45377f" strokeWidth="2.5"/>
              <path d="M131 43 C145 47 159 34 169 24 C176 39 188 42 197 41 L191 57 C183 47 175 47 168 44 C157 56 143 57 132 54Z" fill="url(#animeHair)"/>
              <path d="M136 54 Q145 46 153 54 M174 53 Q183 45 191 52" fill="none" stroke="#493e83" strokeWidth="2.8" strokeLinecap="round"/>
              <ellipse cx="146" cy="62" rx="6" ry="9" fill="#51458f"/>
              <ellipse cx="182" cy="61" rx="6" ry="9" fill="#51458f"/>
              <ellipse cx="148" cy="59" rx="2.2" ry="3.2" fill="#fff"/>
              <ellipse cx="184" cy="58" rx="2.2" ry="3.2" fill="#fff"/>
              <circle cx="149" cy="66" r="1.5" fill="#b9d7ff"/>
              <circle cx="185" cy="65" r="1.5" fill="#b9d7ff"/>
              <ellipse cx="137" cy="73" rx="12" ry="7" fill="url(#animeCheek)"/>
              <ellipse cx="191" cy="72" rx="12" ry="7" fill="url(#animeCheek)"/>
              <path d="M163 69 L160 75 L164 76" fill="none" stroke="#c9877e" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M155 83 Q164 91 174 82" fill="none" stroke="#a9516e" strokeWidth="2.3" strokeLinecap="round"/>
              <path d="M134 35 C142 18 161 13 178 20" fill="none" stroke="#fff0ff" strokeWidth="3.5" strokeLinecap="round" opacity=".85"/>
              <path d="M131 30 C119 44 121 69 137 91 C124 88 114 72 116 53 C117 37 122 25 131 20Z" fill="url(#animeHair)"/>
              <path d="M190 28 C208 42 207 70 192 91 C205 85 215 68 211 49 C208 32 201 22 190 18Z" fill="url(#animeHair)"/>
              <path d="M196 31 L209 23 L209 39Z" fill="#f3cc77" stroke="#8c70be" strokeWidth="1.5"/>
              <path d="M125 104 Q119 109 116 118 M184 103 Q191 108 194 116" fill="none" stroke="#e9fcff" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M133 157 L128 164 M169 157 L174 164" stroke="#d5d9ff" strokeWidth="2" strokeLinecap="round"/>
            </g>
            <path className="dance-spark dance-spark-one" d="M28 74 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z" fill="#f3bd62"/>
            <path className="dance-spark dance-spark-two" d="M270 61 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#8d9fff"/>
          </svg>
          <span className="win-dance-caption">You cleared the whole deck!</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F5132]">
              {modeConfig.label} Cleared
              {isNewBestScore || isNewBestTime || isNewFewestMoves ? ' · New Personal Best' : ''}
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
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-stone-200 py-4 font-mono tabular-nums">
          <div>
            <dt className="font-sans text-xs text-stone-500">Total Score</dt>
            <dd className="mt-0.5 text-xl font-semibold text-[#1C1917]">
              {points.toLocaleString()}
              {isNewBestScore && (
                <span className="ml-1.5 font-sans text-xs font-semibold text-[#0F5132]">
                  Best
                </span>
              )}
              <span className="block font-sans text-[11px] font-normal text-stone-500">
                {comboBonusPoints > 0
                  ? `+${comboBonusPoints.toLocaleString()} combo bonus`
                  : 'Base match points'}
              </span>
            </dd>
          </div>
          <div>
            <dt className="font-sans text-xs text-stone-500">Peak Combo</dt>
            <dd className="mt-0.5 text-xl font-semibold text-[#1C1917]">
              {bestCombo}×
              <span className="block font-sans text-[11px] font-normal text-stone-500">
                {bestStreak} {bestStreak === 1 ? 'pair' : 'pairs'} best streak
              </span>
            </dd>
          </div>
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
              <span className="block font-sans text-[11px] font-normal text-stone-500">
                {accuracy}% accuracy
              </span>
            </dd>
          </div>
        </dl>

        {/* Saved all-time line */}
        <p className="mt-4 text-xs text-stone-500 font-mono tabular-nums">
          Mode Record: {record.bestScore !== null ? `${record.bestScore.toLocaleString()} pts` : '--'} ·{' '}
          {record.bestTimeSeconds !== null ? formatDuration(record.bestTimeSeconds) : '--:--'} ·{' '}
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
  matchedPairs: number;
  totalPairs: number;
  points: number;
  moves: number;
  onResume: () => void;
  onRestart: () => void;
  onBackToMenu: () => void;
}

export function PauseModal({
  elapsedSeconds,
  matchedPairs,
  totalPairs,
  points,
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
          Cards and combo timer are paused while hidden.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-stone-200 py-3 font-mono text-xs tabular-nums text-stone-600">
          <span>
            Score <strong className="text-[#1C1917]">{points.toLocaleString()}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Pairs <strong className="text-[#1C1917]">{matchedPairs}/{totalPairs}</strong>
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
            <strong className="text-[#1C1917]">2. Chain rapid matches for combo multipliers.</strong>{' '}
            Each pair scores 100 base points and starts a 6.5s combo timer. Match consecutive pairs before the timer expires to climb from 1× up to 5× (+500 pts per match).
          </li>
          <li>
            <strong className="text-[#1C1917]">3. Avoid mismatches to protect your combo.</strong>{' '}
            If two cards differ—or the combo timer runs out—your multiplier resets to 1× and mismatched cards flip back face-down.
          </li>
          <li>
            <strong className="text-[#1C1917]">4. Clear the table.</strong>{' '}
            Match every pair to win. Your highest score, fastest time, and fewest moves for each board size are saved locally in your browser.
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

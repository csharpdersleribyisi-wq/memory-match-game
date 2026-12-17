import { Play } from 'lucide-react';
import type { BoardMode, MatchedStyle, RecordsByMode } from '../types';
import { BOARD_MODES, MASTER_DECK } from '../data/deck';
import { formatDuration } from '../utils/storage';

interface TitleMenuProps {
  mode: BoardMode;
  matchedStyle: MatchedStyle;
  records: RecordsByMode;
  onSelectMode: (mode: BoardMode) => void;
  onChangeMatchedStyle: (style: MatchedStyle) => void;
  onStartGame: () => void;
}

const MODE_LIST: BoardMode[] = ['classic', 'standard', 'grand'];

const MODE_HINTS: Record<BoardMode, string> = {
  classic: 'A quick warm-up',
  standard: 'A little more challenge',
  grand: 'For sharp memories',
};

export function TitleMenu({
  mode,
  matchedStyle,
  records,
  onSelectMode,
  onChangeMatchedStyle,
  onStartGame,
}: TitleMenuProps) {
  const activeMode = BOARD_MODES[mode];
  const modeRecord = records[mode];
  const previewCards = MASTER_DECK.slice(0, 6);

  return (
    <main className="title-screen mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-6 sm:px-6 sm:py-9">
      <div className="grid w-full grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-9">
        <section className="flex min-w-0 flex-col gap-6 lg:col-span-6">
          <div className="space-y-3">
            <p className="inline-flex items-center rounded-full border border-indigo-200/20 bg-indigo-200/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-100/85">
              A classic memory game
            </p>
            <h1 className="max-w-xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F3FF] sm:text-5xl [text-wrap:balance]">
              Flip two cards.<br />
              Find every pair.
            </h1>
            <p className="max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
              Remember what you see, match the diner favorites, and try to beat your best score.
              It only takes a moment to learn.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b1228]/75 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.18)] sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-white">Choose your game</h2>
                <p className="mt-0.5 text-xs text-slate-400">You can change this any time.</p>
              </div>
              <span className="rounded-lg bg-white/[0.07] px-2.5 py-1 text-xs font-semibold text-indigo-100">
                {activeMode.pairs * 2} cards
              </span>
            </div>

            <div role="radiogroup" aria-label="Board size" className="grid grid-cols-3 gap-2">
              {MODE_LIST.map((key) => {
                const cfg = BOARD_MODES[key];
                const selected = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectMode(key)}
                    className={`min-w-0 rounded-xl border px-2 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1228] ${
                      selected
                        ? 'border-indigo-200/70 bg-gradient-to-br from-indigo-100 to-violet-100 text-[#222344] shadow-[0_5px_18px_rgba(129,140,248,0.18)]'
                        : 'border-white/10 bg-white/[0.035] text-slate-200 hover:border-white/25 hover:bg-white/[0.075]'
                    }`}
                  >
                    <span className="block text-sm font-bold">{cfg.label}</span>
                    <span className={`mt-1 block text-[11px] leading-4 ${selected ? 'text-indigo-900/75' : 'text-slate-400'}`}>
                      {cfg.pairs} pairs
                    </span>
                    <span className={`mt-2 block text-[10px] leading-4 ${selected ? 'text-indigo-900/65' : 'text-slate-500'}`}>
                      {MODE_HINTS[key]}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-400">{activeMode.description}</p>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-semibold text-slate-200">When you find a pair</h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">Choose what happens to matched cards.</p>
                </div>
                <div className="inline-flex rounded-lg border border-white/10 bg-black/20 p-1" aria-label="Matched card behavior">
                  <button
                    type="button"
                    aria-pressed={matchedStyle === 'clear'}
                    onClick={() => onChangeMatchedStyle('clear')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${
                      matchedStyle === 'clear' ? 'bg-indigo-100 text-indigo-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Clear away
                  </button>
                  <button
                    type="button"
                    aria-pressed={matchedStyle === 'keep'}
                    onClick={() => onChangeMatchedStyle('keep')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${
                      matchedStyle === 'keep' ? 'bg-indigo-100 text-indigo-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Keep visible
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartGame}
              className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl border border-indigo-200/40 bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_28px_rgba(99,102,241,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all hover:-translate-y-0.5 hover:from-indigo-400 hover:to-violet-500 hover:shadow-[0_14px_32px_rgba(99,102,241,0.38)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1228]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Start playing
            </button>
            <p className="mt-2 text-center text-[11px] text-slate-500">
              No account needed · Your records stay in this browser
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-slate-500">Your {activeMode.label} record</span>
            <span>Best score <strong className="ml-1 font-mono text-slate-200">{modeRecord.bestScore !== null ? modeRecord.bestScore.toLocaleString() : '--'}</strong></span>
            <span>Best time <strong className="ml-1 font-mono text-slate-200">{modeRecord.bestTimeSeconds !== null ? formatDuration(modeRecord.bestTimeSeconds) : '--:--'}</strong></span>
            <span>Fewest moves <strong className="ml-1 font-mono text-slate-200">{modeRecord.fewestMoves ?? '--'}</strong></span>
            <span>Wins <strong className="ml-1 font-mono text-slate-200">{modeRecord.gamesWon}</strong></span>
          </div>
        </section>

        <aside className="flex min-w-0 flex-col gap-5 rounded-2xl border border-indigo-100/15 bg-gradient-to-br from-[#252d4b]/90 to-[#151c35]/95 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.24)] sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Meet the diner deck</h2>
              <p className="mt-0.5 text-xs text-slate-400">Six illustrated pairs to discover</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-100/70">
              Card preview
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {previewCards.map((card) => (
              <div
                key={card.id}
                className="flex min-w-0 flex-col rounded-xl border border-white/50 bg-[#F3F0E7] p-2 shadow-[0_8px_18px_rgba(0,0,0,0.2)]"
              >
                <div className="flex items-center justify-between px-0.5 pb-1">
                  <span className="font-mono text-[10px] font-semibold tabular-nums text-stone-600">{card.suitCode}</span>
                  <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: card.accentColor, opacity: 0.65 }} aria-hidden="true" />
                </div>
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#FBF8EE]">
                  {card.imageUrl && (
                    <img
                      src={card.imageUrl}
                      alt={card.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${card.imageScaleClass ?? 'scale-105'}`}
                    />
                  )}
                </div>
                <span className="mt-1.5 block truncate text-center text-[11px] font-bold text-stone-800 sm:text-xs">{card.name}</span>
              </div>
            ))}
          </div>

          <div className="title-howto-grid gap-2 border-t border-white/10 pt-4">
            <div className="rounded-xl border border-white/10 bg-[#0b1228]/75 p-3">
              <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-300/15 text-xs font-bold text-indigo-200">1</span>
              <h3 className="text-xs font-bold text-white">Flip two cards</h3>
              <p className="mt-1 text-[11px] leading-4 text-slate-300">Pick any two cards to reveal what's underneath.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0b1228]/75 p-3">
              <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-300/15 text-xs font-bold text-indigo-200">2</span>
              <h3 className="text-xs font-bold text-white">Chain fast combos</h3>
              <p className="mt-1 text-[11px] leading-4 text-slate-300">Match pairs before the 6.5s timer expires to boost multipliers up to 5×.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0b1228]/75 p-3">
              <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-300/15 text-xs font-bold text-indigo-200">3</span>
              <h3 className="text-xs font-bold text-white">Remember their places</h3>
              <p className="mt-1 text-[11px] leading-4 text-slate-300">Different pictures flip back. Use your memory next turn.</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

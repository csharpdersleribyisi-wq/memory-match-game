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
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid w-full grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Setup & Primary Action */}
        <div className="flex flex-col justify-between gap-7 lg:col-span-6">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#C8DFD4]/80">
              Classic Browser Matching Game · Inspired by kubowania/memory-game
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#FAF6EB] sm:text-5xl [text-wrap:balance] leading-[1.1]">
              Flip two cards. Clear the diner table.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#D8EAE1]/90">
              Test your recall with the classic 12-card diner deck—fries, cheeseburgers,
              hotdogs, ice cream, milkshakes, and pizza—or expand the deal up to 24 cards.
            </p>
          </div>

          {/* Deck Size Selector */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[#FAF6EB]">Board Size</span>
              <span className="text-xs text-[#C8DFD4]/75">
                {activeMode.pairs * 2} cards · {activeMode.pairs} pairs
              </span>
            </div>
            <div
              role="radiogroup"
              aria-label="Board size"
              className="grid grid-cols-3 gap-2.5 rounded-xl bg-black/22 p-1.5 ring-1 ring-white/10"
            >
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
                    className={`rounded-lg px-3 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      selected
                        ? 'bg-[#FAF6EB] text-[#143326] shadow-sm'
                        : 'text-[#D8EAE1]/85 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span className="block text-sm font-semibold whitespace-nowrap">
                      {cfg.label}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 whitespace-nowrap ${
                        selected ? 'text-[#3F5F51]' : 'text-[#C8DFD4]/70'
                      }`}
                    >
                      {cfg.pairs} pairs
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#C8DFD4]/80">{activeMode.description}</p>
          </div>

          {/* Matched Card Behavior */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
            <div>
              <span className="block text-sm font-semibold text-[#FAF6EB]">
                Matched Pairs
              </span>
              <span className="block text-xs text-[#C8DFD4]/75">
                Clear slots like the original repo, or leave matches face-up.
              </span>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-black/22 p-1 ring-1 ring-white/10">
              <button
                type="button"
                onClick={() => onChangeMatchedStyle('clear')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  matchedStyle === 'clear'
                    ? 'bg-[#FAF6EB] text-[#143326]'
                    : 'text-[#D8EAE1]/80 hover:text-white'
                }`}
              >
                Classic Clear
              </button>
              <button
                type="button"
                onClick={() => onChangeMatchedStyle('keep')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  matchedStyle === 'keep'
                    ? 'bg-[#FAF6EB] text-[#143326]'
                    : 'text-[#D8EAE1]/80 hover:text-white'
                }`}
              >
                Keep Face-Up
              </button>
            </div>
          </div>

          {/* Primary Action + Personal Best Metadata */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-white/12 pt-5">
            <button
              type="button"
              onClick={onStartGame}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#DC2626] px-7 py-3.5 text-base font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.28)] hover:bg-[#B91C1C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E4430]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Start Game
            </button>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C8DFD4]/85 font-mono tabular-nums">
              <span>
                Best Time:{' '}
                <strong className="text-[#FAF6EB] font-semibold">
                  {modeRecord.bestTimeSeconds !== null
                    ? formatDuration(modeRecord.bestTimeSeconds)
                    : '--:--'}
                </strong>
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>
                Fewest Moves:{' '}
                <strong className="text-[#FAF6EB] font-semibold">
                  {modeRecord.fewestMoves !== null ? modeRecord.fewestMoves : '--'}
                </strong>
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>
                Wins:{' '}
                <strong className="text-[#FAF6EB] font-semibold">
                  {modeRecord.gamesWon}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Classic 6-Card Deck Showcase & Rules */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#092C1F]/65 p-6 ring-1 ring-white/12 lg:col-span-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg font-semibold text-[#FAF6EB]">
              The Classic Six-Pair Deck
            </h2>
            <span className="text-xs text-[#C8DFD4]/75">
              Illustrated Tabletop Edition
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {previewCards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col rounded-xl bg-[#FAF6EB] p-2 shadow-[0_6px_16px_rgba(0,0,0,0.28)] ring-1 ring-black/15"
              >
                <div className="flex items-center justify-between px-0.5 pb-1">
                  <span className="font-mono text-[10px] font-semibold tabular-nums text-[#57534E]">
                    {card.suitCode}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rotate-45"
                    style={{ backgroundColor: card.accentColor, opacity: 0.55 }}
                    aria-hidden="true"
                  />
                </div>
                <div className="aspect-square w-full overflow-hidden rounded-[6px] bg-[#FAF6EB]">
                  {card.imageUrl && (
                    <img
                      src={card.imageUrl}
                      alt={card.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${card.imageScaleClass ?? 'scale-105'}`}
                    />
                  )}
                </div>
                <span className="mt-1.5 block text-center text-xs font-semibold text-[#1C1917] truncate">
                  {card.name}
                </span>
              </div>
            ))}
          </div>

          {/* Crisp 3-line rules summary */}
          <div className="grid grid-cols-1 gap-3 border-t border-white/12 pt-5 sm:grid-cols-3 text-xs text-[#D8EAE1]/85">
            <div>
              <span className="block font-semibold text-[#FAF6EB] mb-0.5">
                01. Flip two cards
              </span>
              Click or use arrow keys and Enter to turn over any two face-down cards.
            </div>
            <div>
              <span className="block font-semibold text-[#FAF6EB] mb-0.5">
                02. Score +1 per pair
              </span>
              Matching cards lock in and clear the slot. Mismatches flip back down.
            </div>
            <div>
              <span className="block font-semibold text-[#FAF6EB] mb-0.5">
                03. Beat your best
              </span>
              Match every pair in the fewest moves and fastest time to set a record.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

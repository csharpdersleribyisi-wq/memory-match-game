import type { BoardMode, GameState } from '../types';
import { BOARD_MODES } from '../data/deck';

interface TopBarProps {
  gameState: GameState;
  mode: BoardMode;
  onGoHome: () => void;
  onSelectMode: (mode: BoardMode) => void;
  onOpenRules: () => void;
  onPrimaryAction: () => void;
}

const MODE_ORDER: BoardMode[] = ['classic', 'standard', 'grand'];

export function TopBar({
  gameState,
  mode,
  onGoHome,
  onSelectMode,
  onOpenRules,
  onPrimaryAction,
}: TopBarProps) {
  const isPlayingOrSummary = gameState !== 'TITLE_MENU';

  return (
    <header className="w-full border-b border-white/12 bg-[#092C1F]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-xl font-bold tracking-tight text-[#FAF6EB] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
        >
          Memory Match
        </button>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Game navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {MODE_ORDER.map((modeKey) => {
            const cfg = BOARD_MODES[modeKey];
            const isActive = mode === modeKey;
            return (
              <button
                key={modeKey}
                type="button"
                onClick={() => onSelectMode(modeKey)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded ${
                  isActive
                    ? 'text-[#FAF6EB]'
                    : 'text-[#C8DFD4]/80 hover:text-[#FAF6EB]'
                }`}
              >
                {cfg.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#F59E0B]"
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenRules}
            className="py-1 text-[#C8DFD4]/80 hover:text-[#FAF6EB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
          >
            Rules
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#B91C1C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#092C1F]"
          >
            {isPlayingOrSummary ? 'New Deal' : 'Start Game'}
          </button>
        </div>
      </div>
    </header>
  );
}

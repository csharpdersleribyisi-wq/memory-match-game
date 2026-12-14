import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { DeckCard, MatchedStyle } from '../types';
import { renderCardFallbackSvg } from '../data/deck';

interface MemoryCardProps {
  card: DeckCard;
  index: number;
  isFlipped: boolean;
  isMismatch: boolean;
  isJustMatched: boolean;
  matchedStyle: MatchedStyle;
  compact: boolean;
  disabled: boolean;
  onSelect: (index: number) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => void;
}

export function MemoryCard({
  card,
  index,
  isFlipped,
  isMismatch,
  isJustMatched,
  matchedStyle,
  compact,
  disabled,
  onSelect,
  buttonRef,
  onKeyDown,
}: MemoryCardProps) {
  const [imageError, setImageError] = useState(false);

  const isClearedSlot = card.isMatched && matchedStyle === 'clear' && !isJustMatched;
  const showFaceUp = isFlipped || card.isMatched;

  // Classic kubowania/memory-game cleared tile slot (debossed linen outline on felt)
  if (isClearedSlot) {
    return (
      <div
        role="img"
        aria-label={`Card ${index + 1}, ${card.name}, matched and cleared`}
        className="aspect-[5/6] w-full rounded-xl border border-dashed border-white/18 bg-black/14 flex flex-col items-center justify-center gap-1.5 px-2 text-center select-none transition-opacity duration-200"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="text-[11px] font-medium text-[#C8DFD4]/65 truncate max-w-full">
          {card.name}
        </span>
      </div>
    );
  }

  const ariaStatus = card.isMatched
    ? `${card.name}, matched`
    : isFlipped
      ? `${card.name}, face up`
      : 'face down';

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={disabled || card.isMatched}
      aria-label={`Card ${index + 1}, ${ariaStatus}`}
      aria-pressed={showFaceUp}
      onClick={() => onSelect(index)}
      onKeyDown={(e) => onKeyDown?.(e, index)}
      style={{ perspective: '1100px' }}
      className={`card-scene group relative aspect-[5/6] w-full rounded-xl text-left select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E4430] ${
        card.isMatched
          ? 'cursor-default'
          : 'cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-transform duration-200'
      }`}
    >
      <div
        style={{ transition: 'transform 420ms cubic-bezier(0.2, 0.85, 0.25, 1)' }}
        className={`card-inner ${showFaceUp ? 'is-flipped' : ''} ${
          isMismatch ? 'is-mismatch' : ''
        } ${isJustMatched ? 'is-just-matched' : ''}`}
      >
        {/* CARD BACK (Face-Down) */}
        <div className="card-face rounded-xl bg-[#FAF6EB] p-1.5 shadow-[0_6px_16px_rgba(0,0,0,0.32)] ring-1 ring-black/15">
          <div className="card-back-pattern relative flex h-full w-full items-center justify-center rounded-[7px] border border-[#991B1B]/60 overflow-hidden">
            {/* Inner fine brass decorative hairline */}
            <div className="pointer-events-none absolute inset-1.5 rounded-[4px] border border-[#FEF3C7]/35" />
            {/* Center geometric tabletop crest */}
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-[#FEF3C7]/45 bg-[#991B1B]/85 shadow-inner transition-transform duration-150 group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#FEF3C7]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5ZM12 6.8L6.8 12L12 17.2L17.2 12L12 6.8Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* CARD FRONT (Face-Up Illustration) */}
        <div
          className={`card-face card-face-front flex flex-col rounded-xl bg-[#FAF6EB] shadow-[0_8px_20px_rgba(0,0,0,0.34)] overflow-hidden transition-opacity duration-200 ${
            card.isMatched && !isJustMatched
              ? 'ring-2 ring-emerald-500/80 opacity-85'
              : isMismatch
                ? 'ring-2 ring-[#DC2626]'
                : 'ring-1 ring-black/15'
          } ${compact ? 'p-1.5' : 'p-2'}`}
        >
          {/* Card corner index + semantic status indicator (non-hue-only) */}
          <div className="flex items-center justify-between px-0.5 pb-1">
            <span className="font-mono text-[10px] font-semibold tabular-nums text-[#57534E]">
              {card.suitCode}
            </span>
            {card.isMatched ? (
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white"
                aria-hidden="true"
              >
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            ) : isMismatch ? (
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full bg-[#DC2626] text-white"
                aria-hidden="true"
              >
                <X className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            ) : (
              <span
                className="h-2 w-2 rotate-45 rounded-[1px]"
                style={{ backgroundColor: card.accentColor, opacity: 0.45 }}
                aria-hidden="true"
              />
            )}
          </div>

          {/* Artwork frame */}
          <div className="relative flex-1 w-full overflow-hidden rounded-[6px] bg-[#FAF6EB] flex items-center justify-center">
            {card.imageUrl && !imageError ? (
              <img
                src={card.imageUrl}
                alt={card.name}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className={`h-full w-full object-cover select-none pointer-events-none ${
                  card.imageScaleClass ?? 'scale-105'
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#FAF6EB] p-1">
                {renderCardFallbackSvg(card.cardId)}
              </div>
            )}
          </div>

          {/* Clean unboxed card title */}
          <div className="pt-1.5 text-center">
            <span
              className={`block font-semibold text-[#1C1917] leading-tight truncate ${
                compact ? 'text-[11px]' : 'text-xs sm:text-[13px]'
              }`}
            >
              {card.name}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

import type { ReactNode } from 'react';
import type { BoardMode, BoardModeConfig, CardDefinition, DeckCard } from '../types';

export const BOARD_MODES: Record<BoardMode, BoardModeConfig> = {
  classic: {
    id: 'classic',
    label: 'Classic 4×3',
    shortLabel: '4×3',
    pairs: 6,
    colsDesktop: 4,
    colsMobile: 3,
    description: 'The original 12-card kubowania deck — 6 iconic diner pairs.',
  },
  standard: {
    id: 'standard',
    label: 'Standard 4×4',
    shortLabel: '4×4',
    pairs: 8,
    colsDesktop: 4,
    colsMobile: 4,
    description: '16 cards with 8 pairs for a sharper mid-size challenge.',
  },
  grand: {
    id: 'grand',
    label: 'Grand 6×4',
    shortLabel: '6×4',
    pairs: 12,
    colsDesktop: 6,
    colsMobile: 4,
    description: 'Full 24-card diner menu across 12 matching pairs.',
  },
};

// First 6 cards are the exact kubowania/memory-game deck using generated artwork.
// Remaining 6 cards extend the deck for Standard (4×4) and Grand (6×4) modes with matching hand-inked SVGs.
export const MASTER_DECK: CardDefinition[] = [
  {
    id: 'fries',
    name: 'Fries',
    suitCode: '01',
    imageUrl: '/src/assets/images/card_fries_1797224179164.jpg',
    imageScaleClass: 'scale-[1.06]',
    accentColor: '#D97706',
  },
  {
    id: 'cheeseburger',
    name: 'Cheeseburger',
    suitCode: '02',
    imageUrl: '/src/assets/images/card_cheeseburger_1797224180272.jpg',
    imageScaleClass: 'scale-[1.04]',
    accentColor: '#B45309',
  },
  {
    id: 'hotdog',
    name: 'Hotdog',
    suitCode: '03',
    imageUrl: '/src/assets/images/card_hotdog_1797224180599.jpg',
    imageScaleClass: 'scale-[1.42]',
    accentColor: '#DC2626',
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    suitCode: '04',
    imageUrl: '/src/assets/images/card_icecream_1797224181038.jpg',
    imageScaleClass: 'scale-[1.28]',
    accentColor: '#DB2777',
  },
  {
    id: 'milkshake',
    name: 'Milkshake',
    suitCode: '05',
    imageUrl: '/src/assets/images/card_milkshake_1797224182221.jpg',
    imageScaleClass: 'scale-[1.08]',
    accentColor: '#E11D48',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    suitCode: '06',
    imageUrl: '/src/assets/images/card_pizza_1797224182448.jpg',
    imageScaleClass: 'scale-[1.08]',
    accentColor: '#C2410C',
  },
  {
    id: 'donut',
    name: 'Glazed Donut',
    suitCode: '07',
    accentColor: '#EC4899',
  },
  {
    id: 'taco',
    name: 'Street Taco',
    suitCode: '08',
    accentColor: '#EA580C',
  },
  {
    id: 'coffee',
    name: 'Diner Coffee',
    suitCode: '09',
    accentColor: '#78350F',
  },
  {
    id: 'pretzel',
    name: 'Warm Pretzel',
    suitCode: '10',
    accentColor: '#B45309',
  },
  {
    id: 'cupcake',
    name: 'Cupcake',
    suitCode: '11',
    accentColor: '#BE185D',
  },
  {
    id: 'cherry-pie',
    name: 'Cherry Pie',
    suitCode: '12',
    accentColor: '#B91C1C',
  },
];

// Fisher-Yates unbiased shuffle (an upgrade over Math.random() - 0.5 sort while preserving pure randomness)
export function buildShuffledDeck(mode: BoardMode): DeckCard[] {
  const { pairs } = BOARD_MODES[mode];
  const selected = MASTER_DECK.slice(0, pairs);
  const doubled: DeckCard[] = [];

  selected.forEach((def) => {
    doubled.push({
      uid: `${def.id}-a-${Math.random().toString(36).slice(2, 7)}`,
      cardId: def.id,
      name: def.name,
      suitCode: def.suitCode,
      imageUrl: def.imageUrl,
      imageScaleClass: def.imageScaleClass,
      accentColor: def.accentColor,
      isMatched: false,
    });
    doubled.push({
      uid: `${def.id}-b-${Math.random().toString(36).slice(2, 7)}`,
      cardId: def.id,
      name: def.name,
      suitCode: def.suitCode,
      imageUrl: def.imageUrl,
      imageScaleClass: def.imageScaleClass,
      accentColor: def.accentColor,
      isMatched: false,
    });
  });

  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }

  return doubled;
}

// Hand-inked mid-century diner SVG illustrations (used for extended deck cards & resilient image fallback)
export function renderCardFallbackSvg(cardId: string): ReactNode {
  switch (cardId) {
    case 'donut':
      return (
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" aria-hidden="true">
          <circle cx="60" cy="64" r="40" fill="#E3A45B" stroke="#291D16" strokeWidth="3.5" />
          <path
            d="M23 56 C27 32 45 24 60 24 C78 24 94 35 97 56 C93 64 85 56 80 64 C74 71 67 61 60 66 C53 71 45 60 39 65 C33 70 26 63 23 56 Z"
            fill="#F472B6"
            stroke="#291D16"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="62" r="14" fill="#FAF6EB" stroke="#291D16" strokeWidth="3.5" />
          <rect x="40" y="37" width="9" height="3.5" rx="1.75" transform="rotate(-22 40 37)" fill="#FEF08A" stroke="#291D16" strokeWidth="1.2" />
          <rect x="66" y="34" width="9" height="3.5" rx="1.75" transform="rotate(28 66 34)" fill="#FFFFFF" stroke="#291D16" strokeWidth="1.2" />
          <rect x="78" y="47" width="9" height="3.5" rx="1.75" transform="rotate(-14 78 47)" fill="#34D399" stroke="#291D16" strokeWidth="1.2" />
          <rect x="33" y="51" width="8" height="3.5" rx="1.75" transform="rotate(35 33 51)" fill="#60A5FA" stroke="#291D16" strokeWidth="1.2" />
        </svg>
      );
    case 'taco':
      return (
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" aria-hidden="true">
          <path d="M22 72 C24 38 44 30 60 30 C76 30 96 38 98 72 Z" fill="#84CC16" stroke="#291D16" strokeWidth="3" />
          <circle cx="42" cy="48" r="8" fill="#EF4444" stroke="#291D16" strokeWidth="2.5" />
          <circle cx="62" cy="42" r="9" fill="#92400E" stroke="#291D16" strokeWidth="2.5" />
          <circle cx="79" cy="50" r="8" fill="#EF4444" stroke="#291D16" strokeWidth="2.5" />
          <path d="M16 78 C16 48 36 42 60 42 C84 42 104 48 104 78 C104 86 96 90 88 90 L32 90 C24 90 16 86 16 78 Z" fill="#FBBF24" stroke="#291D16" strokeWidth="3.5" />
          <circle cx="38" cy="64" r="2.2" fill="#B45309" />
          <circle cx="54" cy="74" r="2.2" fill="#B45309" />
          <circle cx="72" cy="62" r="2.2" fill="#B45309" />
          <circle cx="85" cy="76" r="2.2" fill="#B45309" />
          <circle cx="46" cy="55" r="1.8" fill="#B45309" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" aria-hidden="true">
          <path d="M46 28 C44 20 50 18 48 12" fill="none" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M60 26 C58 18 64 16 62 10" fill="none" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M74 28 C72 20 78 18 76 12" fill="none" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="60" cy="96" rx="38" ry="8" fill="#E7E5E4" stroke="#291D16" strokeWidth="3" />
          <path d="M84 52 C98 52 100 72 84 74" fill="none" stroke="#291D16" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M84 52 C96 52 98 72 84 74" fill="none" stroke="#FAF6EB" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32 42 L86 42 L81 84 C80 90 73 94 60 94 C47 94 40 90 39 84 Z" fill="#FAF6EB" stroke="#291D16" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M35 58 L83 58 L82 68 L36 68 Z" fill="#DC2626" stroke="#291D16" strokeWidth="2" />
          <ellipse cx="59" cy="42" rx="27" ry="6" fill="#5C3216" stroke="#291D16" strokeWidth="3" />
        </svg>
      );
    case 'pretzel':
      return (
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" aria-hidden="true">
          <path
            d="M36 86 C20 74 20 44 38 34 C54 25 66 42 60 58 C54 74 36 88 26 80 M84 86 C100 74 100 44 82 34 C66 25 54 42 60 58 C66 74 84 88 94 80 M32 82 C46 92 74 92 88 82"
            fill="none"
            stroke="#291D16"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 86 C20 74 20 44 38 34 C54 25 66 42 60 58 C54 74 36 88 26 80 M84 86 C100 74 100 44 82 34 C66 25 54 42 60 58 C66 74 84 88 94 80 M32 82 C46 92 74 92 88 82"
            fill="none"
            stroke="#C27832"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="33" y="42" width="4" height="4" rx="1" fill="#FEFCE8" />
          <rect x="81" y="44" width="4" height="4" rx="1" fill="#FEFCE8" />
          <rect x="58" y="57" width="4" height="4" rx="1" fill="#FEFCE8" />
          <rect x="56" y="84" width="4" height="4" rx="1" fill="#FEFCE8" />
        </svg>
      );
    case 'cupcake':
      return (
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" aria-hidden="true">
          <path d="M32 62 L88 62 L80 96 L40 96 Z" fill="#FDE68A" stroke="#291D16" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="46" y1="62" x2="49" y2="96" stroke="#D97706" strokeWidth="2.5" />
          <line x1="60" y1="62" x2="60" y2="96" stroke="#D97706" strokeWidth="2.5" />
          <line x1="74" y1="62" x2="71" y2="96" stroke="#D97706" strokeWidth="2.5" />
          <path
            d="M26 62 C26 48 38 44 42 44 C42 32 52 26 60 26 C68 26 78 32 78 44 C82 44 94 48 94 62 C94 68 86 70 80 66 C74 71 66 70 60 66 C54 70 46 71 40 66 C34 70 26 68 26 62 Z"
            fill="#F9A8D4"
            stroke="#291D16"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="24" r="8" fill="#DC2626" stroke="#291D16" strokeWidth="3" />
          <path d="M62 16 C65 10 72 10 74 13" fill="none" stroke="#291D16" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'cherry-pie':
      return (
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" aria-hidden="true">
          <path d="M22 68 L98 68 L92 90 L28 90 Z" fill="#B91C1C" stroke="#291D16" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="44" cy="79" r="5" fill="#7F1D1D" />
          <circle cx="62" cy="80" r="5" fill="#7F1D1D" />
          <circle cx="78" cy="78" r="5" fill="#7F1D1D" />
          <path d="M18 68 L60 32 L102 68 Z" fill="#F59E0B" stroke="#291D16" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="42" y1="48" x2="64" y2="68" stroke="#B45309" strokeWidth="3" />
          <line x1="56" y1="36" x2="84" y2="68" stroke="#B45309" strokeWidth="3" />
          <line x1="78" y1="48" x2="54" y2="68" stroke="#B45309" strokeWidth="3" />
          <path d="M16 68 C16 60 24 60 28 65 C33 60 40 60 44 65 C49 60 56 60 60 65 C65 60 72 60 76 65 C81 60 88 60 92 65 C96 60 104 60 104 68 Z" fill="#FBBF24" stroke="#291D16" strokeWidth="3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-3/5 h-3/5" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" rx="16" fill="#FDE68A" stroke="#291D16" strokeWidth="3.5" />
          <path d="M60 38 L78 60 L60 82 L42 60 Z" fill="#DC2626" stroke="#291D16" strokeWidth="3" />
        </svg>
      );
  }
}

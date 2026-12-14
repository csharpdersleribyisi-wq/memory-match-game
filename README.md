# Memory Match

A browser-playable classic card-matching game inspired by [`kubowania/memory-game`](https://github.com/kubowania/memory-game), built with React, TypeScript, Tailwind CSS, and synthesized Web Audio sound effects.

---

## Gameplay Guide

### Objective
Uncover and match every pair of face-down cards on the board in the fewest moves and fastest time possible.

### How a Round Works

1. **Choose Your Setup (Title Menu)**
   - Select a board size: **Classic 4×3** (default), **Standard 4×4**, or **Grand 6×4**.
   - Choose how matched pairs behave: **Classic Clear** or **Keep Face-Up**.
   - Click **Start Game** to shuffle and deal the deck using an unbiased Fisher-Yates shuffle.

2. **Start the Clock**
   - The round timer stays at `00:00` until you flip your very first card.
   - Pausing the game (`P` or **Pause**) or opening the **Rules** modal automatically pauses the clock. When paused, cards are hidden behind an overlay so you cannot study the board while the timer is stopped.

3. **Take a Turn (Flip Two Cards)**
   - Click (or focus and press `Enter`/`Space` on) any face-down card to reveal its illustration and title.
   - Select a second face-down card to check for a match.
   - **Same-Card Guard**: Clicking the same face-up card twice will not count as a move; an inline status message reminds you to pick a different card.

4. **Match vs. Mismatch**
   - **Match**:
     - You earn **+1 point**, your **Moves** counter increments by 1, and your **Streak** increases.
     - Both cards play a celebratory match chime (rising in pitch as your streak grows) and lock in as matched.
     - In **Classic Clear** mode, matched cards briefly celebrate and then clear into recessed labeled slots—faithful to the original `kubowania/memory-game` cleared-tile behavior.
     - In **Keep Face-Up** mode, matched pairs remain face-up on the board with a green checkmark badge.
   - **Mismatch**:
     - Your **Moves** counter increments by 1 and your current **Streak** resets to `0`.
     - Both cards briefly shake with an `×` indicator and an inline notice (*"Sorry, try again."*), giving you a moment to memorize their positions before flipping back face-down.

5. **Win Condition & Round Summary**
   - Matching the final pair immediately stops the clock and plays a victory chord.
   - The **Victory Summary** displays your final **Time**, **Moves**, **Accuracy**, and **Best Streak**, highlights any **New Personal Best**, and lets you start another round immediately with **Play Again** or switch modes with **Change Mode**.

---

## Board Modes & Card Deck

| Mode | Grid (Desktop / Mobile) | Cards | Pairs | Description |
| :--- | :--- | :---: | :---: | :--- |
| **Classic 4×3** | 4×3 / 3×4 | 12 | 6 | The original `kubowania/memory-game` 6-pair diner deck |
| **Standard 4×4** | 4×4 / 4×4 | 16 | 8 | Mid-size challenge adding 2 extra diner pairs |
| **Grand 6×4** | 6×4 / 4×6 | 24 | 12 | Full 12-pair diner menu across 24 cards |

### Full Card Roster
- **Classic 6 Pairs (Illustrated Artwork)**: `01` Fries, `02` Cheeseburger, `03` Hotdog, `04` Ice Cream, `05` Milkshake, `06` Pizza
- **Extended 6 Pairs (Custom SVG Illustrations for 4×4 & 6×4)**: `07` Glazed Donut, `08` Street Taco, `09` Diner Coffee, `10` Warm Pretzel, `11` Cupcake, `12` Cherry Pie

---

## Scoring, Metrics & Local Records

During active play, the HUD tracks:
- **Score**: Pairs matched out of total pairs on the board (`Score 3/6`).
- **Moves**: Total two-card flip attempts.
- **Accuracy**: Percentage of moves that resulted in a match (`Math.round((score / moves) * 100)`).
- **Time**: Elapsed round time (`MM:SS`).
- **Streak**: Consecutive matched pairs (displayed once you hit `×2` or higher).

Your **Best Time**, **Fewest Moves**, **Total Wins**, and **Best Streak** are persisted independently for each board mode in browser `localStorage`, along with your sound and matched-card display preferences.

---

## Controls & Keyboard Shortcuts

| Input | Action |
| :--- | :--- |
| **Click / Tap Card** | Flip a face-down card |
| **Arrow Keys** (`↑` `↓` `←` `→`) | Move focus across playable cards in the grid (skips cleared slots) |
| **Enter** / **Space** | Flip the currently focused card |
| **R** | Deal a fresh shuffled board in the current mode |
| **P** | Pause or resume the active game |
| **M** | Mute or unmute sound effects |
| **Escape** | Close the Rules dialog or resume from Pause |

---

## Audio & Accessibility

- **Synthesized Web Audio**: Flip, match (pitch-scaled by streak), mismatch, deal, and victory cues are synthesized in-browser via the Web Audio API with zero external audio downloads. Toggle audio anytime from the HUD or by pressing `M`.
- **Non-Hue-Only Feedback**: Card states pair color cues with icons (`Check` / `X`), motion feedback, and live status text (`aria-live="polite"`) rather than relying on color alone.
- **Reduced Motion**: Honors the OS/browser `prefers-reduced-motion` preference by minimizing flip transitions and disabling shake/pop animations.

---

## Local Development

```bash
# Install dependencies
npm install

# Start the Vite development server (port 3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build for production
npm run build
```

### Project Structure

```text
src/
├── App.tsx                 # Game state machine, match logic, timer, keyboard shortcuts
├── types.ts                # Core TypeScript types for modes, cards, notices, and records
├── index.css               # Tailwind CSS theme, 3D card flip animations, and styling
├── data/
│   └── deck.tsx            # Board mode configs, 12-card deck, Fisher-Yates shuffle, SVG art
├── components/
│   ├── TopBar.tsx          # Navigation bar with mode switcher, rules trigger, and primary CTA
│   ├── TitleMenu.tsx       # Landing screen with board setup, personal bests, and deck preview
│   ├── MemoryCard.tsx      # 3D-flipping card with cleared-slot and keep-face-up matched states
│   └── Modals.tsx          # Victory summary, pause overlay, and rules/shortcuts dialog
└── utils/
    ├── sound.ts            # Web Audio API sound effect synthesizer
    └── storage.ts          # localStorage persistence for per-mode records and preferences
```

# Memory Match

A browser-playable classic card-matching game inspired by [`kubowania/memory-game`](https://github.com/kubowania/memory-game), built with React, TypeScript, Tailwind CSS, and synthesized Web Audio sound effects.

---

## Gameplay Video

Watch a full Classic 4×3 playthrough—from choosing board settings on the title screen, flipping cards, handling a mismatch, clearing matched pairs, toggling **Keep Face-Up** mode, pausing the clock, and clearing the final pair to reach the victory summary:

![Memory Match Full Gameplay Walkthrough](docs/media/gameplay.gif)

<video src="docs/media/gameplay.mp4" controls muted playsinline width="100%">
  Your Markdown viewer does not support inline HTML5 video. You can watch or download the full 1280×800 recording at <a href="docs/media/gameplay.mp4">docs/media/gameplay.mp4</a>.
</video>

> **Full HD recording:** [`docs/media/gameplay.mp4`](docs/media/gameplay.mp4) (1280×800 H.264) · **Inline animated preview:** [`docs/media/gameplay.gif`](docs/media/gameplay.gif)

---

## Visual Gameplay Walkthrough

### 1. Title Menu & Deck Setup

![Title Menu and Classic Six-Pair Deck](docs/media/01-title-menu.png)

Before dealing, the title screen lets you configure your session and inspect the classic six-pair diner deck (**Fries**, **Cheeseburger**, **Hotdog**, **Ice Cream**, **Milkshake**, and **Pizza**):
- **Board Size**: Choose between **Classic 4×3** (12 cards / 6 pairs), **Standard 4×4** (16 cards / 8 pairs), or **Grand 6×4** (24 cards / 12 pairs).
- **Matched Pairs Style**: Choose **Classic Clear** (matched pairs clear into recessed slots, faithful to the original `kubowania/memory-game` tile-clearing behavior) or **Keep Face-Up** (matched cards stay visible on the board).
- **Personal Bests**: Your **Best Time**, **Fewest Moves**, and **Wins** for the selected board size are displayed alongside the **Start Game** button and saved locally in `localStorage`.

---

### 2. Fresh Deal & Ready State

![Freshly Dealt 4x3 Card Board](docs/media/02-fresh-deal.png)

Clicking **Start Game** (or **New Deal** / pressing `R`) shuffles the deck using an unbiased Fisher-Yates shuffle and lays every card face-down on the board:
- The HUD at the top tracks **Score**, **Moves**, **Accuracy**, and **Time**, plus quick controls for **Clear Matched / Keep Face-Up**, **Pause**, and **Sound**.
- The timer stays at `00:00` until you flip your very first card, giving you a calm start before the clock begins.

---

### 3. Flipping Cards & Mismatch Feedback

![Two Non-Matching Cards Flipped with Inline Feedback](docs/media/03-mismatch-feedback.png)

Each turn consists of flipping two face-down cards:
- Clicking a card flips it in smooth 3D to reveal its index (`01`–`12`), artwork, and item label.
- If the two cards do **not** match (such as **Pizza** and **Milkshake** above), **Moves** increments by `1`, any active streak resets to `0`, and both cards shake gently with a red `×` badge while the inline status bar announces *"Sorry, try again."*
- After a short pause (`680ms`) so you can memorize their positions, both cards automatically flip back face-down.
- **Same-Card Guard**: Clicking the same face-up card twice does not spend a move; the status bar gently prompts you to pick a different card.

---

### 4. Matching Pairs — Classic Clear Mode

![Mid-Game Board in Classic Clear Mode](docs/media/04-match-and-cleared-slots.png)

When two flipped cards match:
- **Score** increases by `+1`, a pitch-ascending Web Audio match chime plays, and the status bar confirms the matched pair (for example, *"You found a match — Hotdog! · +1 point"*).
- In **Classic Clear** mode, matched pairs briefly celebrate and then clear into recessed dashed slots labeled with a checkmark and item name—keeping focus squarely on the remaining face-down cards.
- Matching two or more pairs in a row activates a live **Streak** indicator (`Streak ×2`, `×3`, etc.) in the HUD.

---

### 5. Matching Pairs — Keep Face-Up Mode

![Mid-Game Board in Keep Face-Up Mode](docs/media/05-keep-face-up-mode.png)

You can switch between **Classic Clear** and **Keep Face-Up** at any time—even mid-game—using the HUD toggle button:
- In **Keep Face-Up** mode, matched cards stay revealed on the board with an emerald checkmark badge in the top-right corner so you can see the entire diner spread come together as you play.

---

### 6. Pausing the Game

![Pause Overlay Hiding Active Board](docs/media/06-pause-overlay.png)

Clicking **Pause** or pressing `P` immediately freezes the round timer and blurs/hides the board behind the **Game Paused** modal so cards cannot be studied while the clock is stopped. From here you can:
- **Resume Game** (or press `P` / `Escape`) to continue right where you left off.
- Start a **New Deal** with a freshly shuffled board.
- Return to the **Title Menu** to change board size or check saved records.

---

### 7. Clearing the Board & Victory Summary

![Victory Summary Dialog with Stats and Personal Best](docs/media/07-victory-summary.png)

Matching the final pair stops the clock immediately, plays a victory chord, and opens the **Victory Summary**:
- Celebrates clearing the deck with a final breakdown of **Time**, **Moves**, **Accuracy**, and **Best Streak**.
- Flags any new **Best** time or fewest-moves milestone and updates your saved **Mode Record**.
- Lets you jump straight into another round with **Play Again** (no page reload) or pick a larger grid via **Change Mode**.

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
docs/
└── media/
    ├── gameplay.mp4                    # Full 1280×800 H.264 gameplay recording
    ├── gameplay.gif                    # Animated inline walkthrough preview
    ├── 01-title-menu.png               # Title menu & deck showcase
    ├── 02-fresh-deal.png               # Freshly dealt 4×3 board
    ├── 03-mismatch-feedback.png        # Mismatch shake & inline notice
    ├── 04-match-and-cleared-slots.png  # Classic Clear mid-game board
    ├── 05-keep-face-up-mode.png        # Keep Face-Up mid-game board
    ├── 06-pause-overlay.png            # Pause screen hiding active cards
    └── 07-victory-summary.png          # Victory summary & personal bests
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

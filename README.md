# Imposter

Current version: `v3.1.0`

A pass-the-phone party game. Crewmates see the secret word and imposters bluff. Players give clues in turn, then vote out one suspect.

## Features
- 3-12 player support with a single device.
- Built-in categories with hints: Food, Animals, Travel, Sports, Movies and CS:GO with 40 words each, and 100 current and former NBA players.
- Custom categories saved locally in the browser.
- Enter-to-add custom word builder with automatic token splitting.
- Optional settings to show the Imposter the category, a hint, both, or neither.
- Optional controls for multiple imposters, used-word reset, and custom-category enable/disable.
- Setup and role-reveal are separate screens so players do not see setup controls during pass-around.
- Slightly biased imposter selection so the same player is less likely to be chosen twice in a row.
- Setup choices are remembered on the device.
- Both roles look alike from the side, a double tap cannot skip a player, and an open role hides when the phone locks.
- Used-word tracking with reset button to avoid frequent repeats until reset.
- Quick reshuffle to reuse the same word with a new Imposter assignment.

## Getting started
Play online: https://lcbmann.github.io/imposter/

If you want to run it locally, open `index.html` in a modern browser. No build step is required.

## How to play
1. Choose the player count and optionally pick a category.
2. Decide whether the Imposter should see the category and/or hint.
3. Start the round and pass the phone:
   - Each player taps to reveal their role, then taps again to hide and hand off.
4. Take turns giving a clue without saying the secret word. Discuss and vote out one player.
5. Tap **Reveal the answer** to check the vote. Crewmates win if they catch an imposter. Otherwise the imposters win.

## Custom categories
1. Tap **+ Custom** next to Category and enter a name.
2. Type words and press Enter (or click Add).
3. Put commas between words to keep phrases together, e.g. `new york, bomb site`. Without commas, words split at spaces.
4. Quotes also keep phrases together, e.g. `"new york" "bomb site"`.
5. Optional hint format per entry: `word|hint` or `"multi word|hint text"`.
6. Repeat until your chip list has at least two words, then save.

Open **Settings** to toggle custom categories or reset used words. The question mark opens the rules.

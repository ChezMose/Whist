# Step page

The page used when the same value is entered once per step, usually once per player, one step at a time.

**Contained in:** [game page](game-page.md), whose zones it fills as follows.

## Layout

- **Title:** the name of the phase followed by the progress, e.g. "Contracts 2 / 4".
- **Top-right action:** **Exit**, with the same effect as on the [active game](../active-game.md) screen.
- **Content:** a single card, split from top to bottom into three areas of fixed height. Their heights do not change from one step to the next, so the count selector never moves.
  - **State area** — 20% of the card's height: a message on the state of the game.
  - **Instruction area** — 30% of the card's height: the heading, the details and the prompt, which say what is to be done.
  - **Entry area** — the rest of the card: a [count selector](../../components/count-selector.md), as large as the area allows. No keyboard entry. Values that are not allowed are greyed and cannot be tapped; no warning message is shown. The value entered earlier for the step, if any, is the selector's active value.

  When the current step belongs to a player, the card border and the heading use that player's color.
- **Action bar:** **Previous** and **Next**.
  - Tapping a value on the count selector confirms the step, as **Next** does.
  - **Next** is shown only when a value was entered earlier for the step; it keeps that value. It is disabled when that value is no longer allowed. On the last step, **Next** takes a label that confirms the whole phase.

## Zones

- **State** — what the state area shows. It may be empty on a step.
- **Heading** — what the card heading shows: the player's name, or a label for a step that belongs to no player.
- **Details** — optional extra lines under the heading.
- **Prompt** — the question asked above the count selector.
- **Selector range** — the highest value the count selector displays.
- **Rejected values** — the values displayed but greyed, which cannot be selected.
- **Previous on the first step** — what **Previous** does when there is no step before.

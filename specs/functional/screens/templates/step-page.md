# Step page

The page used when the same value is entered once per step, usually once per player, one step at a time.

**Contained in:** [game page](game-page.md), whose zones it fills as follows.

## Layout

- **Title:** the name of the phase followed by the progress, e.g. "Contracts 2 / 4".
- **Top-right action:** **Exit**, with the same effect as on the [active game](../active-game.md) screen.
- **Content:** a single card, split from top to bottom into three areas of fixed height. Their heights do not change from one step to the next, so the stepper never moves.
  - **State area** — 20% of the card's height: a message on the state of the game.
  - **Instruction area** — 30% of the card's height: the heading, the details and the prompt, which say what is to be done.
  - **Entry area** — the rest of the card: an up/down stepper. No keyboard entry. When the value on the stepper is not allowed, a warning line under the stepper explains why.

  When the current step belongs to a player, the card border and the heading use that player's color.
- **Action bar:** **Previous** and **Next**. On the last step, **Next** takes a label that confirms the whole phase, and it is disabled while the value is not allowed.

## Zones

- **State** — what the state area shows. It may be empty on a step.
- **Heading** — what the card heading shows: the player's name, or a label for a step that belongs to no player.
- **Details** — optional extra lines under the heading.
- **Prompt** — the question asked above the stepper.
- **Stepper range** — the lowest and highest values the stepper allows.
- **Constraint** — when the value is not allowed, and the warning shown.
- **Previous on the first step** — what **Previous** does when there is no step before.

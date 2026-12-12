# Count selector

Selects a number by tapping a button that shows it. It replaces any up/down stepper or keyboard entry of a count. Implemented as `TrickPad` ([components/TrickPad.tsx](../../../components/TrickPad.tsx)).

## Layout

- One button per value, starting at 0, **5 values per row**: 0–4, 5–9, 10–14, 15–19.
- All buttons have the same fixed size: square, or slightly wider than high. A few pixels separate them.
- The selector fills the space it is given, as large as the buttons' shape allows.
- **Same size on every step of a game.** The number of rows is set by the highest value the game can ever need (the game's maximum trick count), never by the values shown on the current step. It is at least 3 rows, even when fewer are needed. With 3 players the maximum is 17, so the selector has 4 rows.

## Parameters

- **Max displayed value** — only the buttons from 0 to this value are displayed. The space of the others stays empty.
- **Rejected values** — values that are displayed but greyed and cannot be tapped. A button is never tappable when its value cannot be selected.
- **Active value** — the value entered earlier for this step, if any, displayed in the accent color. When no value is known, no button is highlighted.

## Behaviour

- Tapping a button selects its value and confirms the step at once, like **Next**.

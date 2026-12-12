# Result phase

Opened by **Result** on the [active game](active-game.md) screen. Once every player has entered a result, the scores are calculated and saved automatically, and the app returns to the active game screen with the updated scores.

**Template:** [step page](templates/step-page.md)

The phase has one step per player.

## Player steps

- **State:** the number of tricks remaining: the round's trick count minus the sum of the results of the players before the current one in round order.
- **Heading:** the name of the player whose turn it is.
- **Details:** the player's contract for this round, e.g. "Contract: 3", so the result can be entered against it.
- **Prompt:** how many tricks the player actually won.
- **Stepper range:** from 0 to the round's trick count.
- **Constraint:** on the last player's step, the value is not allowed when the total of all results differs from the round's trick count, since every trick is won by exactly one player. The warning gives the expected total.

# Contracts phase

Opened by **Contracts** on the [active game](active-game.md) screen. Once every player has entered a contract, the app returns to the active game screen, which shows the contracts.

**Template:** [step page](templates/step-page.md)

The phase starts with one step for the number of tricks in the round, then has one step per player.

## Trick count step

- **State:** empty, since the round's trick count is not known yet.
- **Heading:** a label for the number of tricks.
- **Prompt:** how many tricks are in this round.
- **Selector range:** up to the maximum trick count: 52 divided by the number of players, rounded down.
- **Rejected values:** 0, since a round has at least one trick.
- The app needs this number to enforce the contracts constraint.

## Player steps

- **State:** the number of tricks remaining: the round's trick count minus the sum of the contracts of the players before the current one in round order. It is negative when those players have already bid more tricks than the round holds.
- **Heading:** the name of the player whose turn it is.
- **Prompt:** how many tricks the player expects to win.
- **Selector range:** up to the round's trick count.
- **Rejected values:** on the last player's step, the value that would make the total of all contracts equal the round's trick count. This makes sure at least one player scores negatively. No value is rejected on the other players' steps.

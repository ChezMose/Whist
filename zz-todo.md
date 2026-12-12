

------------------------

------------------------


------------------------
TODO: split the contract/result template into 3 zones (message, player, input)

--------------------------------------------------------
In /specs/functional, add a 'components' folder that contains the component that need an advanced description.

Add a Claude.md to index those.

Add a first component: count selector.
The count selector is used to select a number by displaying buttons with numbers.
5 values per row.
Each button has a fixed width.
It can display values from 0 to 13, never more.
The component has a max displayed value, meaning it displays only the buttons under that max.
The component has a rejected value that is displayed but disabled and greyed.
The component has an active value that is displayed with a different color.

In all the screens, the stepper is to be replaced by the count selector.
The size of the count selector is the same on all the screens, meaning it has to leave space for 3 lines even if only 1 line is required.
Delete the stepper as it is now useless.

---

TODO
update the US to remove the Next button is no value is known
clicking the selector is like nexting.
use the 'active' color to show the previous selection

Update US-5-2, the 'Contracts constraint' is not indicated by a message but by greying the 
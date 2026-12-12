# Page templates

A page template describes the shared layout around a page's content: the bars, buttons and navigation that several screens have in common.

- A page template can contain another page template: it then fills one of its zones with that template. The template it sits in is named under **Contained in**.
- A page template can define **zones** in its content area. A screen that uses the template describes what each zone holds.
- Each screen names its template under **Template**, then describes its zones.

## Templates

- [tab-page.md](tab-page.md) — page reached from the bottom tab bar.
- [stack-page.md](stack-page.md) — page opened on top of the tabs, with a back button.
- [modal-page.md](modal-page.md) — page that opens over the current screen to make a choice.
- [game-page.md](game-page.md) — page of the Game tab, with a top bar and a bottom action bar. Contained in the tab page.
- [step-page.md](step-page.md) — page that asks for one value per step, one player at a time. Contained in the game page.

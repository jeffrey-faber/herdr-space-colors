# herdr-space-colors

A status-board sidebar for the [Herdr](https://herdr.dev) desktop app, built for delegating work to coding agents.

- **Color marks, grouped.** Right-click a space and pick a color. The Spaces sidebar groups spaces by color under
  labeled, foldable headers: by default **Open** (green), **Waiting** (yellow), **Blocked** (orange), **Review**
  (blue, kept for reference), the other colors by name, **Unmarked**, and **Closed** (red, last, folded).
- **Whose turn is it.** Each space's square shows a pulsing **bot** while an agent in it is running and a **human**
  when its agents sit waiting on you (brighter when one finished unseen or asked a question; a badge when it needs
  permission). The time on the right is how long it has been that way.

This is for the **Herdr desktop app** (`herdr-app`). It is not a plugin for the terminal `herdr`.

## What you get

- **Groups:** rename one by right-clicking its header (the menu's swatches show your names as tooltips). Click a
  header to fold it; a folded group still shows the space you're in, and its header gets a dot when an agent in it
  needs you. Empty groups are hidden.
- **Drag to recolor:** drop a space onto a row in another group and it takes that group's color, except into a
  locked group (Closed): that takes the menu, so nothing lands there by accident.
- **Locked groups:** switching to a space in a locked group (Closed, by default) puts a card over it, so stray
  typing goes to the card instead of the terminal: **Just look** (or Esc), **Move to Review**, or **Reopen as
  Open**. Lock or unlock any group from its header's right-click "Group settings". Herdr has no real input lock;
  this guards against accidents, and a running agent keeps running.
- **Real order:** the sidebar moves the spaces themselves into group order, so `ctrl-1`..`ctrl-9` match what you see.
- **Your colors stay yours:** agents never change a mark; the square shows their state.
- Marks, labels, locks and fold state survive restarts (`shared("space.marks")`, `shared("space.markLabels")`,
  `shared("space.locks")`).

## Install

```sh
git clone https://github.com/jeffrey-faber/herdr-space-colors
cd herdr-space-colors
cp -R mods/spaces-colors mods/space-menu mods/group-label mods/space-lock ~/.config/herdr-app/mods/
cp layouts/main-colors.json ~/.config/herdr-app/layouts/
for m in spaces-colors space-menu group-label space-lock; do herdr-app check ~/.config/herdr-app/mods/$m; done
herdr-app do layout.switch '{"name":"main-colors"}'
```

Or ask the agent running inside Herdr to "add herdr.dev/layouts/jeffrey-faber/herdr-space-colors". The recipe is
in [RECIPE.md](RECIPE.md).

**Undo:** switch back with `ctrl-shift-l` (or `herdr-app do layout.switch '{"name":"main"}'`), then delete the four
mod folders and the layout file.

## Caveats

- `spaces-colors` and `space-menu` are modified copies of Herdr's own `spaces` and `menu` mods (from Herdr 0.1.16).
  Herdr never updates copies, so later improvements to its sidebar or menus won't show up here until these are
  re-based on the new versions.
- `main-colors` is a copy of Herdr's `main` layout with the sidebar pointed at `spaces-colors`. If you already use
  your own layout, just change its Spaces block to `"content": { "mod": "spaces-colors" }` instead.
- Grouping reorders your spaces for real (`space.move`), within each machine.

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for what was changed from Herdr's originals.

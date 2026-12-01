# herdr-space-colors

Mark your [Herdr](https://herdr.dev) spaces with colored circles. Right-click a space in the sidebar and pick one of
10 colors. The circle shows at the end of the space's row and stays after Herdr restarts.

This is for the **Herdr desktop app** (`herdr-app`). It is not a plugin for the terminal `herdr`.

## What you get

- A row of 10 color swatches (red, orange, yellow, green, teal, blue, purple, pink, brown, gray) plus "No color" at
  the top of every space's right-click menu.
- A colored circle on each marked space in the Spaces sidebar, or a small dot when the sidebar is narrowed to a rail.
- Marks are stored in Herdr's shared state (`shared("space.marks")`, saved in `shared.json`), keyed by space ID, so
  they survive restarts and renames.

## Install

```sh
git clone https://github.com/jeffrey-faber/herdr-space-colors
cd herdr-space-colors
cp -R mods/spaces-colors mods/space-menu ~/.config/herdr-app/mods/
cp layouts/main-colors.json ~/.config/herdr-app/layouts/
herdr-app check ~/.config/herdr-app/mods/spaces-colors
herdr-app check ~/.config/herdr-app/mods/space-menu
herdr-app do layout.switch '{"name":"main-colors"}'
```

Or ask the agent running inside Herdr to "add herdr.dev/layouts/jeffrey-faber/herdr-space-colors". The recipe is
in [RECIPE.md](RECIPE.md).

**Undo:** switch back with `ctrl-shift-l` (or `herdr-app do layout.switch '{"name":"main"}'`), then delete the two mod
folders and the layout file.

## Caveats

- `spaces-colors` and `space-menu` are modified copies of Herdr's own `spaces` and `menu` mods (from Herdr 0.1.16).
  Herdr never updates copies, so later improvements to its sidebar or menus won't show up here until these are
  re-based on the new versions.
- `main-colors` is a copy of Herdr's `main` layout with the sidebar pointed at `spaces-colors`. If you already use
  your own layout, just change its Spaces block to `"content": { "mod": "spaces-colors" }` instead.

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for what was changed from Herdr's originals.

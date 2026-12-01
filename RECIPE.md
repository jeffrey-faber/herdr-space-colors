# Space Colors

Herdr's main window, with one addition: you can mark any space with a colored circle. Right-click a space in the
Spaces sidebar and the menu opens with a row of color swatches above the usual items. Click one and that space gets
a circle in that color at the right end of its row. The empty swatch clears it. Marks stay after Herdr restarts.

## What you see

- **Spaces sidebar:** identical to Herdr's `main` layout, plus a 9px filled circle at the far right of each marked
  space's row (after the repo/branch tail). In the narrow rail (sidebar under 160px), a 6px dot sits 3px from the
  left edge of the space's number cell. Unmarked spaces look exactly as before.
- **Space right-click menu** (a 236px-wide popup): the first row holds 11 18px swatches with 2px gaps. Ten are
  12px filled circles in fixed colors: Red `#ef4444`, Orange `#f97316`, Yellow `#eab308`, Green `#22c55e`, Teal
  `#14b8a6`, Blue `#3b82f6`, Purple `#a855f7`, Pink `#ec4899`, Brown `#a16207`, Gray `#9ca3af`. The last is an
  empty 12px circle with a 1px `dim` border ("No color"). A thin `border` line separates the row from Herdr's
  normal items (Rename, New/Open/Remove worktree, Close).
- The colors are fixed hex values, the same in every theme.

## How it behaves

- Hovering a swatch shows its name as a tooltip and gives it a 1px `muted` ring. The space's current color has a
  1px `foreground` ring.
- Clicking a swatch sets the mark, closes the menu, and the sidebar circle appears at once. Clicking "No color"
  removes the mark.
- Marks are keyed by space ID, so renaming a space keeps its mark. A closed space's mark is simply never drawn.
- Agent status, drag-to-reorder, worktree nesting, machines and the menu's keyboard (↑/↓, Enter, Esc) all behave
  as in Herdr's shipped mods.

## Built from

- `layouts/main-colors.json`: a `layout.clone` of `main`, with the `spaces` block's `content.mod` changed to
  `spaces-colors`.
- `mods/spaces-colors`: a `mod.clone` of `spaces`. It reads `shared("space.marks")`, a map of
  `{ [space id]: "#rrggbb" }`, and accepts only 6-digit hex values. It draws `div().size(n).rounded(n / 2).bg(hex)`
  in `row()` (after the git tail) and in `compact()`. `menu()` opens
  `openOverlay({ mod: "space-menu", kind: "popup", width: 236, height: 300, props: { tab: "space", target: { id } } })`.
- `mods/space-menu`: a `mod.clone` of `menu`. When `props().tab === "space"`, it renders the swatch row before the
  items. A click copies the map and sets or deletes the space's key with `setShared("space.marks", …)`, then
  `closeOverlay(props().overlay)`.
- No programs, network or files outside Herdr's shared state.

## Watch out

- Colors in gpui-kit must be `#hex` strings: `"transparent"` is rejected; use `#00000000`.
- Clones are never updated by Herdr; rebase them when Herdr's `spaces` or `menu` change.
- The popup height is a maximum; the menu sizes to its items.

## Done when

- `herdr-app check` passes for both mods, and `herdr-app status` shows `"layout": "main-colors"` with no errors.
- Right-clicking a space shows the swatch row; picking Blue puts a blue circle on that row; "No color" removes it.
- After quitting and reopening Herdr, the marks are still there.

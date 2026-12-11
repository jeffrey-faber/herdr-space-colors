# Space Colors

Herdr's main window with a Spaces sidebar that works as a status board for delegated agent work. Right-click a
space to give it a color; the sidebar groups spaces by color under labeled, foldable headers (Open, Waiting,
Blocked, Review, ..., Closed), a card guards spaces in locked groups (Closed) against stray typing, and each space's square says whose turn it is: a pulsing bot while an agent runs, a human
when it is waiting on you.

## What you see

- **Spaces sidebar** (Herdr's `main` layout otherwise): under the "Spaces" title, one group per mark color in
  use, in this order: Green "Open", Yellow "Waiting", Orange "Blocked", Blue "Review", Teal, Purple, Pink, Brown,
  Gray (by color name), any other hex, "Unmarked", then Red "Closed". Each group header is 26px tall, 11px medium text in
  `muted`: a 7px dot in the group's color (an empty `dim`-bordered dot for Unmarked), the label, the count in `dim`,
  a 10px `dim` lock icon when the group locks input, and a right-aligned 11px chevron (down open, right folded).
  Empty groups are not drawn.
- **Rows** (as Herdr's, 30px, 8px radius, `selected` when active): an 18px rounded-5 square, the name, the
  repo/branch tail with ahead/behind, the age of the agent state (11px; `dim` for running and idle, the status
  color for done/blocked), and a 9px circle in the mark's color.
- **The square:** no agent: the name's first letter, bold 10.5px `dim` on `raised`. Agent running: a 12px bot
  icon in `working` on a `working`-tinted tile (alpha 0x26, border 0x4d), its opacity looping 0.35..1 every 1600ms.
  Agents idle: a human icon in `foreground` on a `muted` tile. Done (finished unseen): human in `done` on a stronger
  tile (0x40/0x99). Blocked: human in `blocked`, plus an 8px `blocked` badge at the top right with a 1.5px `chrome`
  border. Tooltip: "Agent running", "Your move: ..." and the age.
- **Space right-click menu** (236px popup): a row of 11 swatches above Herdr's items, Green `#22c55e`, Yellow
  `#eab308`, Orange `#f97316`, Blue `#3b82f6`, Red `#ef4444`, Teal `#14b8a6`, Purple `#a855f7`, Pink `#ec4899`,
  Brown `#a16207`, Gray `#9ca3af`, and an empty "No color"/Unmarked circle. Tooltips show the group labels.
- **Lock card** (`space-lock`, a 440px modal dialog): a 10px dot in the group's color, the group label in 15px
  semibold, a 14px `dim` lock icon on the right; "This space is parked, so typing is held here." in 12.5px `muted`;
  right-aligned buttons Just look, Move to Review (hidden in Review itself) and the primary Reopen as Open.
- **Narrow rail** (sidebar under 160px): each group is a 2px bar in its color (40% when folded) with a tooltip;
  rows are Herdr's numbered cells with a 6px mark dot.

## How it behaves

- Clicking a swatch sets the mark (`shared("space.marks")[id] = "#rrggbb"`) and the space moves to that group.
- Clicking a group header folds or opens it (per sidebar copy, localStorage `groups.folded`); Closed starts
  folded. A folded group still shows the active space. Folded, its header shows a 6px dot in `blocked` or `done`
  when an agent in it needs the person.
- Right-clicking a header opens the `group-label` "Group settings" dialog; Enter saves the name to
  `shared("space.markLabels")[key]` (empty resets to the default, Esc cancels); its switch, "Lock input when I open
  a space here", toggles `shared("space.locks")[key]` at once (Closed is locked unless set false).
- Switching to a space in a locked group (`guard()`, checked every 250ms, once per visit, not at load and not
  when the mark changes in place) opens the lock card. It takes the keyboard and swallows keys; Esc or Just look
  closes it; Move to Review / Reopen as Open set the mark to `#3b82f6` / `#22c55e` and close it.
- Dragging a space onto a row of another group sets its mark to that group's, then moves it; never into a
  locked group.
- The sidebar reorders the spaces for real (`space.move`) into group order within each machine's block, keeping
  their relative order, so `space.select:N` keys follow the visible order. A worktree keeps its └─ only while it
  sits directly under its repo's space in the same group.
- Agent state comes from `spaces()[i].status` (blocked > done > idle > working) and the tabs' `changed_at` /
  `working_since`; ages refresh every 30s. Marks are never changed automatically.

## Built from

- `layouts/main-colors.json`: `layout.clone` of `main`, Spaces block `content.mod` = `spaces-colors`.
- `mods/spaces-colors`: `mod.clone` of `spaces`; adds `byGroup()` (sort inside `ordered()` before its
  `space.move` batch), `sections()`/`groupHeader()` (used in both the one-machine and per-machine paths of
  `grouped()`), `avatar()`, `signalOf()`; icons `bot.svg` and `user`-shaped `human.svg` (Lucide shapes).
- `mods/space-menu`: `mod.clone` of `menu`, swatch row when `props().tab === "space"`.
- `mods/group-label`: a dialog like Herdr's `prompt`, props `{ key, label, fallback }`.
- `mods/space-lock`: the lock card, props `{ space, key, label }`, focused with `cx.focus_handle()` (again after
  300ms), `on_key_down` stops every key.
- No programs beyond Herdr's own git reads, no network, no files outside Herdr's shared state.

## Watch out

- Colors must be `#hex` strings (`"transparent"` is rejected; use `#00000000`).
- `herdr-app check` renders without props: guard `props()` fields (group-label's swatch).
- Herdr has no terminal input lock and `keys.json` has no per-space section; the card is the closest thing.
  Three buttons need the 440px width: at 360px the first one spills out of the card.
- Animate with `.loop(...)`, never timers; keep `space.move` inside a machine's block or the reorder retries.
- Clones are never updated by Herdr; rebase them when its `spaces` or `menu` change.

## Done when

- `herdr-app check` passes for all four mods and `herdr-app status` shows `"layout": "main-colors"`, no errors.
- Marking a space Green puts it under "Open"; renaming the header sticks after a restart; Closed starts folded.
- An agent running in a space shows the pulsing bot; when it stops, a human with an age appears.
- `herdr-app ls` lists spaces in the same order as the sidebar.
- Switching to a red space shows the lock card; typing doesn't reach its terminal; Reopen as Open moves it to Open.

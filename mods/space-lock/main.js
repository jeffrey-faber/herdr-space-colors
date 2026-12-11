// The card spaces-colors puts over a space whose status group locks input
// (Closed by default): while it's up, typing goes here, not to the terminal.
// Reopen moves the space to the first group (green, "Open"), Review to blue (kept
// for reference, unlocked); Just look or Esc
// dismisses it for this visit. Props { space, key, label, overlay }.
import { View, div, svg } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { props, closeOverlay, theme, shared, setShared } from "herdr";

const OPEN = "#22c55e";
const REVIEW = "#3b82f6";

export default class SpaceLock extends View {
  init(_props, cx) {
    this.handle = cx.focus_handle();
    this.handle.focus();
    cx.timer.after(300, () => this.handle.focus());
  }

  move(hex) {
    const p = props() ?? {};
    const marks = { ...(shared("space.marks") ?? {}) };
    marks[p.space] = hex;
    setShared("space.marks", marks);
    closeOverlay(p.overlay);
  }

  render() {
    const t = theme();
    const p = props() ?? {};
    const key = p.key && p.key !== "none" ? p.key : null;
    const labels = shared("space.markLabels") ?? {};
    const openLabel = labels[OPEN] || "Open";
    const reviewLabel = labels[REVIEW] || "Review";
    const button = (id, text, primary, action) => h_flex().id(id).h(32).px(14).items_center().rounded(8)
      .border_1().border_color(primary ? t.solid : t.input).bg(primary ? t.solid : t.raised)
      .text_color(primary ? t.solid_foreground : t.foreground).text_size(12.5).font_medium().cursor_pointer()
      .hover((s) => s.opacity(0.88)).on_click(action).child(text);
    // Every key lands here and goes nowhere; Esc is Herdr's (it closes the card).
    return v_flex().id("space-lock").track_focus(this.handle).on_key_down((_e, cx) => cx.stop_propagation())
      .w_full().min_h(0).p(18).gap(6).bg(t.popover).text_color(t.foreground)
      .child(h_flex().gap(8).items_center()
        .child(key ? div().size(10).rounded(5).bg(key) : div().size(10).rounded(5).border_1().border_color(t.dim))
        .child(div().flex_1().text_size(15).font_semibold().child(p.label ?? "Closed"))
        .child(svg("mods/spaces-colors/lock.svg").size(14).text_color(t.dim)))
      .child(div().text_size(12.5).text_color(t.muted).child("This space is parked, so typing is held here."))
      .child(h_flex().pt(14).gap(8).justify_end()
        .child(button("sl-look", "Just look", false, () => closeOverlay(p.overlay)))
        .when(p.key !== REVIEW, (el) => el.child(button("sl-review", `Move to ${reviewLabel}`, false, () => this.move(REVIEW))))
        .child(button("sl-reopen", `Reopen as ${openLabel}`, true, () => this.move(OPEN))));
  }
}

// Renames a status group in the spaces sidebar (spaces-colors): Enter saves,
// Esc cancels, an empty name goes back to the default.
// Props { key: "#rrggbb" | "none", label, fallback, overlay }.
// Saves shared("space.markLabels")[key]. Its lock switch sets shared("space.locks")[key]:
// opening a space in a locked group puts the space-lock card over it (Closed: on by default).
import { View, div, svg } from "gpui-kit";
import { v_flex, h_flex, InputState, Input } from "gpui-base";
import { props, closeOverlay, theme, shared, setShared } from "herdr";

export default class GroupLabel extends View {
  init(_props, cx) {
    const p = props() ?? {};
    this.text = p.label ?? "";
    this.input = InputState.new({ value: this.text, placeholder: p.fallback ?? "" });
    if (this.text) this.input.set_selected_range({ start: 0, end: this.text.length });
    this.input.on("change", (_e, cx) => { this.text = this.input.value(); cx.notify(); });
    this.input.on("submit", () => this.save());
    this.input.focus();
    cx.timer.after(600, () => this.input.focus());
    this.handle = cx.focus_handle();
  }

  save() {
    const p = props() ?? {};
    const labels = { ...(shared("space.markLabels") ?? {}) };
    const name = this.text.trim();
    if (name && name !== p.fallback) labels[p.key] = name;
    else delete labels[p.key];
    setShared("space.markLabels", labels);
    closeOverlay(p.overlay);
  }

  locked() {
    const key = props()?.key;
    return (shared("space.locks") ?? {})[key] ?? key === "#ef4444";
  }

  toggleLock() {
    const key = props()?.key;
    if (!key) return;
    setShared("space.locks", { ...(shared("space.locks") ?? {}), [key]: !this.locked() });
  }

  render() {
    const t = theme();
    const p = props() ?? {};
    const button = (id, text, primary, action) => h_flex().id(id).h(32).px(14).items_center().rounded(8)
      .border_1().border_color(primary ? t.solid : t.input).bg(primary ? t.solid : t.raised)
      .text_color(primary ? t.solid_foreground : t.foreground).text_size(12.5).font_medium().cursor_pointer()
      .hover((s) => s.opacity(0.88)).on_click(action).child(text);
    const swatch = !p.key || p.key === "none"
      ? div().size(10).rounded(5).border_1().border_color(t.dim)
      : div().size(10).rounded(5).bg(p.key);
    return v_flex().id("group-label").track_focus(this.handle)
      .on_key_down((e, cx) => { if (e.key === "escape") { closeOverlay(p.overlay); cx.stop_propagation(); } })
      .w_full().min_h(0).p(18).bg(t.popover).text_color(t.foreground)
      .child(h_flex().gap(8).items_center().child(swatch)
        .child(div().flex_1().text_size(15).font_semibold().child("Group settings"))
        .child(div().text_size(11).text_color(t.dim).child("Esc")))
      .child(div().pt(16).pb(7).text_size(11.5).text_color(t.dim).child(`Empty resets to "${p.fallback ?? ""}"`))
      .child(Input.new(this.input).h(36).px(10).rounded(9).border_1().border_color(t.accent).bg(t.background).text_size(12.8).text_color(t.foreground))
      .child(h_flex().id("gl-lock").mt(14).gap(9).items_center().cursor_pointer().on_click(() => this.toggleLock())
        .child(h_flex().w(30).h(18).flex_none().rounded(9).px(2).items_center()
          .bg(this.locked() ? t.accent : t.raised).border_1().border_color(this.locked() ? t.accent : t.input)
          .when(this.locked(), (el) => el.justify_end())
          .child(div().size(12).rounded(6).bg(this.locked() ? t.accent_foreground : t.muted)))
        .child(svg("mods/spaces-colors/lock.svg").size(13).flex_none().text_color(t.muted))
        .child(div().text_size(12.5).child("Lock input when I open a space here")))
      .child(h_flex().pt(20).gap(8).justify_end()
        .child(button("gl-cancel", "Cancel", false, () => closeOverlay(p.overlay)))
        .child(button("gl-save", "Save", true, () => this.save())));
  }
}

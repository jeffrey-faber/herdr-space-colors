// Renames a status group in the spaces sidebar (spaces-colors): Enter saves,
// Esc cancels, an empty name goes back to the default.
// Props { key: "#rrggbb" | "none", label, fallback, overlay }.
// Saves shared("space.markLabels")[key].
import { View, div } from "gpui-kit";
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
        .child(div().flex_1().text_size(15).font_semibold().child("Name this group"))
        .child(div().text_size(11).text_color(t.dim).child("Esc")))
      .child(div().pt(16).pb(7).text_size(11.5).text_color(t.dim).child(`Empty resets to "${p.fallback ?? ""}"`))
      .child(Input.new(this.input).h(36).px(10).rounded(9).border_1().border_color(t.accent).bg(t.background).text_size(12.8).text_color(t.foreground))
      .child(h_flex().pt(20).gap(8).justify_end()
        .child(button("gl-cancel", "Cancel", false, () => closeOverlay(p.overlay)))
        .child(button("gl-save", "Save", true, () => this.save())));
  }
}

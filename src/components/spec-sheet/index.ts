import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-sp { display: grid; gap: 26px; }
@container (min-width: 900px) { .wt-sp { grid-template-columns: 1.4fr .6fr; align-items: stretch; } }
.wt-sp-table { display: grid; grid-template-columns: 1fr 1fr; border-top: 2px solid var(--ink); }
.wt-sp-table div { display: grid; gap: 2px; padding: 18px 4px; border-bottom: 1px solid var(--line); }
.wt-sp-table div:nth-child(odd) { padding-inline-end: 18px; border-inline-end: 1px solid var(--line); }
.wt-sp-table div:nth-child(even) { padding-inline-start: 18px; }
.wt-sp-table dt { color: var(--muted); font-size: .78rem; letter-spacing: .06em; }
.wt-sp-table dd { margin: 0; font-family: var(--display); font-size: 1.5rem; font-weight: 500; }
.wt-sp-depth { position: relative; display: grid; grid-template-columns: auto 1fr; gap: 14px; padding: 24px; background: linear-gradient(180deg, #9ac3d6, #1f4a66 70%, #0d2233); color: #eaf4f8; overflow: hidden; }
.wt-sp-depth ol { display: grid; align-content: space-between; height: 100%; min-height: 300px; font-size: .78rem; opacity: .85; }
.wt-sp-depth ol li::before { content: "— "; }
.wt-sp-depth > div { position: relative; }
.wt-sp-depth > div i { position: absolute; inset-inline: 0; top: var(--d); border-top: 2px dashed #c8a96e; }
.wt-sp-depth > div b { position: absolute; inset-inline-start: 0; top: calc(var(--d) + 6px); font-family: var(--display); font-size: 2rem; font-weight: 500; color: #f1ede4; }
.wt-sp-depth p { position: absolute; inset-inline: 24px; bottom: 18px; font-size: .82rem; }`;

export default class SpecSheet extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-spec-sheet", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ label: localizedString(row.label), value: localizedString(row.value) })).filter((row) => row.label);
    const depth = Math.min(300, Math.max(0, numOf(cfg.depth, 100)));
    const marks = [0, 50, 100, 200, 300];
    return html`<section id="specs" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        <div class="wt-sp">
          ${items.length ? html`<dl class="wt-sp-table wt-rev">${items.map((row) => html`<div><dt>${row.label}</dt><dd>${row.value}</dd></div>`)}</dl>` : emptyCopy()}
          ${depth ? html`<div class="wt-sp-depth wt-rev" style="--i:1">
            <ol aria-hidden="true">${marks.map((d) => html`<li>${localDigits(d)} ${t({ ar: "م", en: "m" })}</li>`)}</ol>
            <div style=${`--d:${Math.round((depth / 300) * 100)}%`}><i></i><b>${localDigits(depth)} ${t({ ar: "م", en: "m" })}</b></div>
            ${localizedString(cfg.depth_note) ? html`<p>${localizedString(cfg.depth_note)}</p>` : nothing}
          </div>` : nothing}
        </div>
      </div>
    </section>`;
  }
}

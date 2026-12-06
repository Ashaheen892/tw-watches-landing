import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-wf { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .wt-wf { grid-template-columns: 1fr 1fr; } }
.wt-wf-viz { position: relative; display: grid; place-items: center; aspect-ratio: 1; max-width: 420px; width: 100%; justify-self: center; }
.wt-wf-wrist { position: absolute; inset: 8%; border-radius: 50%; border: 22px solid var(--soft-2); }
.wt-wf-case { position: relative; display: grid; place-items: center; width: var(--d); aspect-ratio: 1; border-radius: 50%; background: var(--ink); color: var(--page); box-shadow: 0 0 0 6px var(--accent); transition: width .3s; }
.wt-wf-case b { font-family: var(--display); font-size: 2rem; font-weight: 500; }
.wt-wf-ctrl { display: grid; gap: 18px; }
.wt-wf-ctrl label { display: grid; gap: 8px; }
.wt-wf-ctrl output { font-family: var(--display); font-size: 3.4rem; line-height: 1; }
.wt-wf-ctrl input { width: 100%; accent-color: var(--accent); height: 28px; }
.wt-wf-models { display: grid; gap: 6px; }
.wt-wf-models div { display: flex; justify-content: space-between; gap: 10px; padding: 12px 14px; border: 1px solid var(--line); color: var(--muted); }
.wt-wf-models div.is-fit { border-color: var(--ink); color: var(--ink); background: var(--card); }
.wt-wf-models div.is-fit::after { content: "✓"; color: var(--accent); font-weight: 800; }
.wt-wf-models span { font-variant-numeric: tabular-nums; }`;

export default class WristFit extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private wrist = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-wrist-fit", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const models = rows<Record<string, any>>(cfg, "models").map((row) => ({ name: localizedString(row.name), mm: numOf(row.mm, 40) })).filter((row) => row.name);
    const wrist = Math.min(22, Math.max(13, this.wrist || numOf(cfg.start, 17)));
    const ideal = Math.round(wrist * 2.3 + 1);
    const lo = ideal - 3, hi = ideal + 3;
    return html`<section id="fit" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        <div class="wt-wf">
          <div class="wt-wf-viz wt-rev" aria-hidden="true"><span class="wt-wf-wrist"></span><span class="wt-wf-case" style=${`--d:${Math.round(ideal * 1.6 + 70)}px`}><b>${localDigits(ideal)}</b></span></div>
          <div class="wt-wf-ctrl wt-rev" style="--i:1">
            <label>${t({ ar: "محيط معصمك", en: "Your wrist" })}<output>${localDigits(wrist)} ${t({ ar: "سم", en: "cm" })}</output>
              <input type="range" min="13" max="22" step="0.5" .value=${String(wrist)} @input=${(e: Event) => { this.wrist = Number((e.target as HTMLInputElement).value); }} /></label>
            <p aria-live="polite">${t({ ar: `المقاس المريح لك بين ${localDigits(lo)} و${localDigits(hi)} ملم`, en: `A comfortable case is ${lo} to ${hi} mm` })}</p>
            ${models.length ? html`<div class="wt-wf-models">${models.map((row) => html`<div class=${row.mm >= lo && row.mm <= hi ? "is-fit" : ""}><b>${row.name}</b><span>${localDigits(row.mm)} ${t({ ar: "ملم", en: "mm" })}</span></div>`)}</div>` : nothing}
            ${localizedString(cfg.note) ? html`<p class="wt-hint">${localizedString(cfg.note)}</p>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
}

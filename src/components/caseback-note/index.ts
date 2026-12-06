import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-cb { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .wt-cb { grid-template-columns: 1fr 1fr; } }
.wt-cb-back { justify-self: center; width: min(100%, 380px); aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, #e8e4dc 0 52%, #cfc8ba 53% 56%, #e2ddd3 57% 100%); box-shadow: inset 0 0 0 10px #bdb6a6, inset 0 0 0 12px #f3f0ea, 0 30px 50px -34px rgba(0,0,0,.6); }
.wt-cb-back svg { width: 100%; height: 100%; }
.wt-cb-back text { fill: #4a4438; font-family: var(--display); font-size: 7px; letter-spacing: .06em; }
.wt-cb-back .c { fill: #7a705e; font-size: 5px; letter-spacing: .3em; }
.wt-cb-form { display: grid; gap: 16px; }
.wt-cb-form label { display: grid; gap: 6px; font-weight: 600; }
.wt-cb-form input { padding: 14px 16px; border: 1px solid var(--line); background: var(--card); color: var(--ink); font: inherit; }
.wt-cb-boxes { display: grid; gap: 8px; }
.wt-cb-boxes label { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border: 1px solid var(--line); cursor: pointer; font-weight: 400; }
.wt-cb-boxes label:has(input:checked) { border-color: var(--ink); background: var(--card); }
.wt-cb-boxes input { accent-color: var(--accent); width: 18px; height: 18px; }
.wt-cb-boxes em { margin-inline-start: auto; font-style: normal; color: var(--muted); }`;

export default class CasebackNote extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private words: string | null = null;
  @state() private box = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-caseback-note", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const max = Math.min(40, Math.max(8, numOf(cfg.max_chars, 26)));
    const words = (this.words ?? localizedString(cfg.sample)).slice(0, max);
    const boxes = rows<Record<string, any>>(cfg, "boxes").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name);
    const bi = Math.min(this.box, Math.max(0, boxes.length - 1));
    return html`<section id="engrave" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap wt-cb">
        <div class="wt-cb-back wt-rev" role="img" aria-label=${words}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="wt-arc" d="M 18 50 A 32 32 0 1 1 82 50"></path></defs>
            <text><textPath href="#wt-arc" startOffset="50%" text-anchor="middle">${words}</textPath></text>
            <text class="c" x="50" y="58" text-anchor="middle">${localizedString(cfg.center_text)}</text>
          </svg>
        </div>
        <div class="wt-cb-form wt-rev" style="--i:1">
          ${heading(cfg, "is-start")}
          <label>${t({ ar: "النقش", en: "Engraving" })} <small class="wt-hint">${localDigits(words.length)} / ${localDigits(max)}</small>
            <input type="text" maxlength=${max} .value=${words} @input=${(e: Event) => { this.words = (e.target as HTMLInputElement).value; }} /></label>
          ${boxes.length ? html`<div class="wt-cb-boxes" role="radiogroup">${boxes.map((row, i) => html`<label><input type="radio" name="wt-box" .checked=${i === bi} @change=${() => { this.box = i; }} />${row.name}<em>${row.price ? `+ ${priceText(row.price)}` : t({ ar: "مجاني", en: "Free" })}</em></label>`)}</div>` : nothing}
          ${renderCta(cfg.button, String(cfg.url || ""))}
        </div>
      </div>
    </section>`;
  }
}

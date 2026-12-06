import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-ss { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .wt-ss { grid-template-columns: 1.1fr .9fr; } }
.wt-ss-stage { position: relative; display: grid; place-items: center; min-height: 420px; overflow: hidden; background: var(--card); }
.wt-ss-band { position: absolute; top: -10%; bottom: -10%; width: 34%; background: var(--c); transition: background .4s; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
.wt-ss-band::before, .wt-ss-band::after { content: ""; position: absolute; left: 50%; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: rgba(0,0,0,.35); }
.wt-ss-band::before { top: 14%; box-shadow: 0 18px 0 rgba(0,0,0,.35), 0 36px 0 rgba(0,0,0,.35); }
.wt-ss-band::after { bottom: 14%; }
.wt-ss-stage figure { position: relative; width: min(66%, 300px); aspect-ratio: 1; border-radius: 50%; overflow: hidden; box-shadow: 0 30px 50px -30px rgba(0,0,0,.6); background: var(--soft); }
.wt-ss-stage img { width: 100%; height: 100%; object-fit: cover; }
.wt-ss-list { display: grid; gap: 8px; }
.wt-ss-list button { display: grid; grid-template-columns: 28px 1fr auto; gap: 14px; align-items: center; padding: 14px 16px; border: 1px solid var(--line); background: none; color: var(--ink); text-align: start; cursor: pointer; }
.wt-ss-list button i { width: 28px; height: 44px; border-radius: 4px; background: var(--c); }
.wt-ss-list button small { display: block; color: var(--muted); font-size: .78rem; }
.wt-ss-list button.is-on { border-color: var(--ink); background: var(--card); }
.wt-ss-total { display: flex; justify-content: space-between; align-items: center; gap: 14px; margin-top: 10px; }
.wt-ss-total strong { font-family: var(--display); font-size: 2rem; font-weight: 500; }`;

export default class StrapSwap extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-strap-swap", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), material: localizedString(row.material), color: String(row.color || "#333"), price: numOf(row.price) }))
      .filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    const base = numOf(cfg.base_price);
    return html`<section id="straps" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="wt-ss">
          <div class="wt-ss-stage wt-rev" style=${`--c:${item.color}`}><span class="wt-ss-band" aria-hidden="true"></span><figure>${img(cfg.image, localizedString(cfg.title))}</figure></div>
          <div class="wt-rev" style="--i:1">
            <div class="wt-ss-list" role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => { this.at = i; }}><i aria-hidden="true"></i><span><b>${row.name}</b>${row.material ? html`<small>${row.material}</small>` : nothing}</span><span>${row.price ? `+ ${priceText(row.price)}` : t({ ar: "مشمول", en: "Included" })}</span></button>`)}</div>
            <div class="wt-ss-total" aria-live="polite"><strong>${priceText(base + item.price)}</strong>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

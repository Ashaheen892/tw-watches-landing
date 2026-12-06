import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-mt-tabs { display: flex; justify-content: center; gap: 0; margin-bottom: 26px; border-bottom: 1px solid var(--line); }
.wt-mt-tabs button { position: relative; padding: 14px 22px; border: 0; background: none; color: var(--muted); font-family: var(--display); font-size: 1.4rem; cursor: pointer; }
.wt-mt-tabs button.is-on { color: var(--ink); }
.wt-mt-tabs button.is-on::after { content: ""; position: absolute; inset-inline: 22px; bottom: -1px; height: 3px; background: var(--accent); }
.wt-mt-panel { display: grid; gap: 26px; align-items: center; }
@container (min-width: 860px) { .wt-mt-panel { grid-template-columns: 1fr 1fr; } }
.wt-mt-panel figure { aspect-ratio: 4 / 3; overflow: hidden; background: var(--soft); filter: grayscale(.2); }
.wt-mt-panel img { width: 100%; height: 100%; object-fit: cover; }
.wt-mt-panel p { color: var(--ink-soft); font-size: 1.02rem; }
.wt-mt-facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; margin-top: 20px; background: var(--line); border: 1px solid var(--line); }
.wt-mt-facts div { display: grid; gap: 4px; padding: 14px; background: var(--page); }
.wt-mt-facts small { color: var(--muted); font-size: .74rem; }
.wt-mt-facts b { font-family: var(--display); font-size: 1.3rem; font-weight: 500; }`;

export default class MovementTabs extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-movement-tabs", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), text: localizedString(row.text), accuracy: localizedString(row.accuracy), reserve: localizedString(row.reserve), service: localizedString(row.service), image: row.image }))
      .filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="movement" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="wt-mt-tabs" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}>${row.name}</button>`)}</div>
        <div class="wt-mt-panel wt-rev" role="tabpanel">
          <figure>${img(item.image, item.name)}</figure>
          <div>
            <p>${item.text}</p>
            <div class="wt-mt-facts">
              <div><small>${t({ ar: "الدقة", en: "Accuracy" })}</small><b>${item.accuracy || "—"}</b></div>
              <div><small>${t({ ar: "مخزون الطاقة", en: "Power reserve" })}</small><b>${item.reserve || "—"}</b></div>
              <div><small>${t({ ar: "الصيانة", en: "Service" })}</small><b>${item.service || "—"}</b></div>
            </div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-wq { max-width: 960px; margin-inline: auto; }
.wt-wq details { display: block; border-top: 1px solid var(--line); }
.wt-wq details:last-child { border-bottom: 1px solid var(--line); }
.wt-wq summary { list-style: none; display: grid; grid-template-columns: 64px 1fr auto; gap: 16px; align-items: center; padding: 20px 0; cursor: pointer; font-size: 1.08rem; font-weight: 600; }
.wt-wq summary::-webkit-details-marker { display: none; }
.wt-wq summary span { font-family: var(--display); font-size: 1.8rem; font-weight: 500; color: var(--muted); }
.wt-wq summary::after { content: "+"; font-family: var(--display); font-size: 1.8rem; color: var(--accent); transition: transform .3s; }
.wt-wq details[open] summary::after { transform: rotate(45deg); }
.wt-wq details[open] summary span { color: var(--accent); }
.wt-wq p { padding: 0 0 22px; padding-inline-start: 80px; color: var(--ink-soft); }`;

export default class WatchFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-watch-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="wt-wq">${items.map((row, at) => html`<details class="wt-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary><span>${localDigits(String(at + 1).padStart(2, "0"))}</span>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

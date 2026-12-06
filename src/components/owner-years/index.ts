import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-oy { display: grid; gap: 0; border-top: 1px solid var(--line); }
.wt-oy-item { display: grid; gap: 14px; padding: 26px 0; border-bottom: 1px solid var(--line); }
@container (min-width: 760px) { .wt-oy-item { grid-template-columns: 180px 1fr 200px; align-items: start; } }
.wt-oy-years { font-family: var(--display); font-size: 3.6rem; font-weight: 500; line-height: .9; color: var(--accent); }
.wt-oy-years small { display: block; font-family: var(--sans); font-size: .74rem; color: var(--muted); letter-spacing: .08em; margin-top: 8px; }
.wt-oy-item blockquote { margin: 0; font-size: 1.15rem; line-height: 1.7; }
.wt-oy-who { display: grid; gap: 2px; font-size: .86rem; }
.wt-oy-who span { color: var(--muted); }`;

export default class OwnerYears extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-owner-years", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ years: localizedString(row.years), name: localizedString(row.name), model: localizedString(row.model), text: localizedString(row.text) }))
      .filter((row) => row.text);
    return html`<section id="owners" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="wt-oy">${items.map((row, i) => html`<article class="wt-oy-item wt-rev" style=${`--i:${i % 4}`}>
          <p class="wt-oy-years">${row.years}<small>${t({ ar: "في المعصم", en: "on the wrist" })}</small></p>
          <blockquote>${row.text}</blockquote>
          <p class="wt-oy-who"><b>${row.name}</b><span>${row.model}</span></p>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

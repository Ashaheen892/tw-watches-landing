import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-wp-copy { display: grid; gap: 10px; max-width: 760px; }
.wt-wp-copy p:last-child { color: var(--ink-soft); }
.wt-wp-rule { display: flex; flex-wrap: wrap; margin-top: 30px; border-top: 2px solid var(--ink); }
.wt-wp-item { position: relative; flex: 1 1 200px; display: grid; gap: 4px; padding: 22px 18px 6px; color: var(--ink); }
.wt-wp-item::before { content: ""; position: absolute; top: 0; inset-inline-start: 0; height: 18px; border-inline-start: 2px solid var(--ink); }
.wt-wp-item::after { content: ""; position: absolute; top: 0; inset-inline-start: 25%; width: 50%; height: 8px; background: repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 12%); }
.wt-wp-item img { max-height: 34px; width: auto; }
.wt-wp-item small { color: var(--accent); font-size: .78rem; }`;

export default class WatchPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-watch-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        <div class="wt-wp-copy wt-rev">
          ${localizedString(cfg.kicker) ? html`<p class="wt-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="wt-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="wt-wp-rule wt-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="wt-wp-item" href=${row.url}>${inner(row)}</a>`
          : html`<div class="wt-wp-item">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

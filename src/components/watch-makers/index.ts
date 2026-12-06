import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.wt-wm { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); border-top: 1px solid var(--line); border-inline-start: 1px solid var(--line); }
.wt-wm-item { position: relative; display: grid; gap: 10px; padding: 22px; border-bottom: 1px solid var(--line); border-inline-end: 1px solid var(--line); color: var(--ink); }
.wt-wm-item > span { font-family: var(--display); font-size: 1rem; color: var(--muted); letter-spacing: .2em; }
.wt-wm-item figure { aspect-ratio: 4 / 3; overflow: hidden; background: var(--soft); }
.wt-wm-item img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); transition: filter .5s, transform .5s; }
.wt-wm-item:hover img { filter: none; transform: scale(1.03); }
.wt-wm-item figure em { display: grid; place-items: center; height: 100%; font-style: normal; font-family: var(--display); font-size: 3rem; color: var(--accent); }
.wt-wm-item b { font-family: var(--display); font-size: 1.5rem; font-weight: 500; }
.wt-wm-item small { color: var(--muted); }`;

export default class WatchMakers extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-watch-makers", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number], at: number) => html`<span>${localDigits(String(at + 1).padStart(2, "0"))}</span><figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<em aria-hidden="true">${row.name.slice(0, 1)}</em>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="wt-wm">${items.map((row, at) => row.url
          ? html`<a class="wt-wm-item wt-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row, at)}</a>`
          : html`<div class="wt-wm-item wt-rev" style=${`--i:${at % 6}`}>${inner(row, at)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

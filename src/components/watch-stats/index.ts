import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.wt-ws { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(18px, 4vw, 46px); padding: clamp(24px, 4vw, 40px); border-radius: 999px; background: #0e0f12; color: #f1ede4; box-shadow: 0 0 0 1px rgba(200,169,110,.35); }
.wt-ws-sub { display: grid; place-content: center; justify-items: center; width: 150px; aspect-ratio: 1; border-radius: 50%; text-align: center; background: repeating-conic-gradient(from 0deg, rgba(255,255,255,.35) 0 1deg, transparent 1deg 30deg) , #0e0f12; -webkit-mask: radial-gradient(circle, #000 0 100%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.25); }
.wt-ws-sub b { font-family: var(--display); font-size: 2.3rem; font-weight: 500; line-height: 1; color: #c8a96e; }
.wt-ws-sub span { max-width: 12ch; font-size: .74rem; opacity: .8; margin-top: 4px; }
@container (max-width: 700px) { .wt-ws { border-radius: 40px; } .wt-ws-sub { width: 130px; } }`;

export default class WatchStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".wt-ws-sub b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-watch-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="wt-ws wt-rev">${items.map((row) => html`<div class="wt-ws-sub"><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

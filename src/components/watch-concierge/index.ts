import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.wt-wc { display: grid; gap: 30px; padding: clamp(28px, 5vw, 60px); background: #0e0f12; color: #f1ede4; }
@container (min-width: 880px) { .wt-wc { grid-template-columns: 1fr 1fr; align-items: end; } }
.wt-wc .wt-h2, .wt-wc .wt-kicker { color: inherit; }
.wt-wc .wt-kicker { color: #c8a96e; }
.wt-wc-text { margin-top: 10px; color: #b9b3a6; }
.wt-wc-hours { margin-top: 16px; font-family: var(--display); letter-spacing: .1em; color: #c8a96e; }
.wt-wc-acts { display: grid; border-top: 1px solid rgba(255,255,255,.2); }
.wt-wc-acts a { display: grid; grid-template-columns: 110px 1fr auto; gap: 14px; align-items: center; padding: 18px 2px; border-bottom: 1px solid rgba(255,255,255,.2); transition: padding .3s, color .3s; }
.wt-wc-acts a:hover { padding-inline-start: 12px; color: #c8a96e; }
.wt-wc-acts small { color: #8c877c; font-size: .76rem; letter-spacing: .1em; }
.wt-wc-acts b { overflow-wrap: anywhere; font-weight: 500; }
.wt-wc-acts a::after { content: "↗"; color: #c8a96e; }`;

export default class WatchConcierge extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-watch-concierge", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="wt-wrap">
        <div class="wt-wc wt-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="wt-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="wt-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="wt-wc-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="wt-wc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="wt-wc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}

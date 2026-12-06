import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits, priceText } from "../../utils/ui.js";
import { svg } from "lit";
import { mount } from "../../utils/section.js";

const css = `.wt-dh { position: relative; overflow: hidden; background: var(--wt-section-bg, #0e0f12); color: #f1ede4; }
.wt-dh-grid { display: grid; gap: clamp(26px, 5vw, 60px); align-items: center; min-height: min(86vh, 720px); padding-block: 60px; }
@container (min-width: 960px) { .wt-dh-grid { grid-template-columns: 1fr 1.1fr; } }
.wt-dh-copy { display: grid; gap: 18px; }
.wt-dh-kick { font-family: var(--display); font-size: 1.1rem; letter-spacing: .3em; color: #c8a96e; }
.wt-dh-title { font-family: var(--display); font-weight: 500; font-size: clamp(3rem, 7vw, 5.4rem); line-height: 1.2; }
.wt-dh-text { max-width: 46ch; color: #b9b3a6; }
.wt-dh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.14); }
.wt-dh-buy strong { font-family: var(--display); font-size: 2.2rem; font-weight: 500; }
.wt-dh-art { position: relative; display: grid; place-items: center; }
.wt-dh-photo { width: min(100%, 520px); aspect-ratio: 1; border-radius: 50%; overflow: hidden; background: #1b1c21; }
.wt-dh-photo img { width: 100%; height: 100%; object-fit: cover; }
.wt-dh-clock { position: absolute; inset-inline-start: 0; bottom: 2%; width: clamp(130px, 18vw, 190px); aspect-ratio: 1; border-radius: 50%; background: #f1ede4; box-shadow: 0 0 0 8px #0e0f12, 0 0 0 9px #c8a96e; }
.wt-dh-clock svg { width: 100%; height: 100%; }
.wt-dh-clock line { stroke-linecap: round; }
.wt-dh-clock .h { stroke: #0e0f12; stroke-width: 5; }
.wt-dh-clock .m { stroke: #0e0f12; stroke-width: 3; }
.wt-dh-clock .s { stroke: #b08d57; stroke-width: 1.5; }
.wt-dh-clock .tk { stroke: #0e0f12; stroke-width: 1; opacity: .5; }
.wt-dh-clock .tk.b { stroke-width: 3; opacity: 1; }
.wt-dh-live { position: absolute; inset-inline-end: 0; top: 6%; font-family: var(--display); font-size: 1.1rem; letter-spacing: .14em; color: #c8a96e; }`;

export default class DialHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private now = new Date();
  private beat = 0;
  protected firstUpdated() {
    this.beat = window.setInterval(() => {
      if (!this.isConnected) { window.clearInterval(this.beat); return; }
      this.now = new Date();
    }, 1000);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-dial-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const n = this.now;
    const s = n.getSeconds(), m = n.getMinutes() + s / 60, h = (n.getHours() % 12) + m / 60;
    const hand = (cls: string, deg: number, len: number) => svg`<line class=${cls} x1="50" y1="50" x2=${50 + len * Math.sin((deg * Math.PI) / 180)} y2=${50 - len * Math.cos((deg * Math.PI) / 180)}></line>`;
    return html`<section class=${`wt-root wt-dh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap wt-dh-grid">
        <div class="wt-dh-copy wt-rev">
          ${localizedString(cfg.kicker) ? html`<p class="wt-dh-kick">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="wt-dh-title">${title}</h1>
          ${localizedString(cfg.text) ? html`<p class="wt-dh-text">${localizedString(cfg.text)}</p>` : nothing}
          <div class="wt-dh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>
        <div class="wt-dh-art wt-rev" style="--i:1">
          <figure class="wt-dh-photo">${img(cfg.image, title)}</figure>
          <span class="wt-dh-live" aria-hidden="true">${localDigits(n.toLocaleTimeString("en-GB"))}</span>
          <div class="wt-dh-clock" role="img" aria-label=${t({ ar: "الوقت الآن", en: "The time now" })}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              ${Array.from({ length: 60 }, (_, i) => svg`<line class=${`tk ${i % 5 === 0 ? "b" : ""}`} x1=${50 + 44 * Math.sin((i * 6 * Math.PI) / 180)} y1=${50 - 44 * Math.cos((i * 6 * Math.PI) / 180)} x2=${50 + (i % 5 === 0 ? 38 : 41) * Math.sin((i * 6 * Math.PI) / 180)} y2=${50 - (i % 5 === 0 ? 38 : 41) * Math.cos((i * 6 * Math.PI) / 180)}></line>`)}
              ${hand("h", h * 30, 22)}${hand("m", m * 6, 32)}${hand("s", s * 6, 38)}
              <circle cx="50" cy="50" r="2.5" fill="#b08d57"></circle>
            </svg>
          </div>
        </div>
      </div>
    </section>`;
  }
}

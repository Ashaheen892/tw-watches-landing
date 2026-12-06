import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.wt-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: wt-ofin .35s ease; }
@keyframes wt-ofin { from { opacity: 0; } }
.wt-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.wt-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.wt-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.wt-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.wt-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.wt-of-time b { font-variant-numeric: tabular-nums; }
.wt-of-note { display: block; opacity: .75; font-size: .76rem; }
.wt-of-pic img, .wt-of-pic .wt-ph { width: 100%; height: 100%; object-fit: cover; }

.wt-of-card { position: relative; display: grid; gap: 26px; align-items: center; max-width: 980px; margin-inline: auto; padding: clamp(30px, 5vw, 56px); background: #0e0f12; color: #f1ede4; border: 1px solid #c8a96e; }
@container (min-width: 760px) { .wt-of-card { grid-template-columns: 1fr 1.3fr 220px; } }
.wt-of-foil { position: absolute; inset: 10px; border: 1px solid rgba(200,169,110,.35); pointer-events: none; }
.wt-of-big { white-space: nowrap; font-family: var(--display); font-size: clamp(2.8rem, 6vw, 4.4rem); font-weight: 500; line-height: 1; background: linear-gradient(120deg, #9c7a43, #f3dfa8, #b08d57); -webkit-background-clip: text; background-clip: text; color: transparent; }
.wt-of-body { display: grid; gap: 10px; justify-items: start; }
.wt-of-kick { font-family: var(--display); letter-spacing: .3em; color: #c8a96e; }
.wt-of-title { font-family: var(--display); font-weight: 500; font-size: clamp(1.8rem, 4vw, 2.6rem); }
.wt-of-text { color: #b9b3a6; }
.wt-of-code { border: 1px solid #c8a96e; }
.wt-of-code code { color: #c8a96e; }
.wt-of-code button { background: #c8a96e; color: #0e0f12; }
.wt-of-time { font-family: var(--display); letter-spacing: .1em; color: #c8a96e; font-size: 1.1rem; }
.wt-of-pic { aspect-ratio: 3 / 4; filter: grayscale(.3); }`;

export default class DialOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "wt-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-dial-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`wt-of-card ${inPop ? "is-pop" : "wt-rev"}`}>
      <span class="wt-of-foil" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="wt-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="wt-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="wt-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="wt-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="wt-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="wt-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="wt-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="wt-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="wt-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`wt-root wt-sec wt-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="wt-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="wt-of-popin"><button type="button" class="wt-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}

import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getCollectionItems, getConfig, linkHref, localizedString, t, unwrapValue, watchLocale } from "../../utils/config.js";
import { announceCss, announceStrips, announceTone, rotateStrips, stopStrips } from "../../utils/announce.js";
import { applyTone, currentTone, savedTone, schemeOf } from "../../utils/landing.js";
import { baseCss, injectFonts, injectStyles, sectionStyle, setKitFont, watchReveal } from "../../utils/styles.js";
import { localDigits } from "../../utils/ui.js";

const css = `.wt-bar { position: relative; background: var(--wt-section-bg, var(--page)); }
.wt-bar::after { content: ""; position: absolute; inset: auto 0 0; height: 8px; background: repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 10px); -webkit-mask: linear-gradient(0deg, #000 0 100%); opacity: .35; }
.wt-nav { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 24px; min-height: 80px; }
.wt-logo { font-family: var(--display); font-size: 2rem; font-weight: 600; letter-spacing: .18em; color: var(--ink); }
.wt-logo img { height: 40px; width: auto; max-width: 40vw; object-fit: contain; }
.wt-nav ul { display: flex; justify-content: center; gap: 26px; }
.wt-nav ul a { display: inline-flex; align-items: baseline; gap: 6px; font-size: .9rem; color: var(--ink-soft); }
.wt-nav ul a small { font-family: var(--display); font-size: .8rem; color: var(--accent); }
.wt-nav ul a:hover { color: var(--ink); }
.wt-tools { display: flex; align-items: center; gap: 10px; }
.wt-clock { padding: 4px 12px; border: 1px solid var(--ink); font-family: var(--display); font-size: 1.1rem; letter-spacing: .12em; font-variant-numeric: tabular-nums; }
.wt-menu, .wt-tone { display: inline-grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; color: var(--ink); cursor: pointer; }
.wt-tone svg { width: 16px; height: 16px; }
.wt-menu { display: none; }
@container (max-width: 860px) {
  .wt-nav { grid-template-columns: auto 1fr; min-height: 66px; }
  .wt-logo { font-size: 1.6rem; }
  .wt-tools { justify-self: end; }
  .wt-nav ul { display: none; position: absolute; inset-inline: 0; top: 100%; z-index: 5; flex-direction: column; gap: 0; padding: 6px var(--pad) 14px; background: var(--page); border-bottom: 1px solid var(--line); }
  .wt-nav ul a { padding: 12px 0; width: 100%; border-bottom: 1px solid var(--line); }
  .wt-nav.is-open ul { display: flex; }
  .wt-menu { display: inline-grid; }
}
@container (max-width: 420px) { .wt-clock { display: none; } }`;

export default class DialBar extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  @state() private dark = false;
  private stop = () => {};
  private pinned: HTMLElement | null = null;
  private opened: HTMLElement[] = [];
  private modeKey = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("wt-host");
    injectFonts();
    injectStyles("wt-base", baseCss);
    injectStyles("wt-announce", announceCss("wt", "dial"));
    injectStyles("wt-dial-bar", css);
    const stopLocale = watchLocale(this);
    const stopReveal = watchReveal(this);
    const onTone = () => { this.dark = currentTone() === "dark"; };
    window.addEventListener("wt-tone", onTone);
    this.stop = () => {
      stopLocale();
      stopReveal();
      window.removeEventListener("wt-tone", onTone);
      this.release();
    };
  }

  protected willUpdate() {
    const cfg = getConfig(this.config);
    setKitFont(this.kitFont(cfg));
    const key = `${unwrapValue(cfg.default_mode) || "light"}|${this.showMode(cfg)}`;
    if (key === this.modeKey) return;
    this.modeKey = key;
    applyTone(this.openingMode(cfg));
    this.dark = currentTone() === "dark";
  }

  disconnectedCallback() {
    stopStrips(this, "wt");
    this.stop();
    super.disconnectedCallback();
  }

  protected updated() {
    rotateStrips(this, "wt");
    this.pin();
  }

  private showMode(cfg: Record<string, any>): boolean {
    if (cfg.show_mode_toggle == null || cfg.show_mode_toggle === "") return true;
    return flag(cfg.show_mode_toggle);
  }

  /** Missing or off inherits the Salla store font. On uses the kit typeface. */
  private kitFont(cfg: Record<string, any>): boolean {
    if (cfg.use_kit_font == null || cfg.use_kit_font === "") return false;
    return flag(cfg.use_kit_font);
  }

  private openingMode(cfg: Record<string, any>): "light" | "dark" {
    const base = String(unwrapValue(cfg.default_mode) || "light");
    if (this.showMode(cfg)) {
      const saved = savedTone();
      if (saved) return saved;
    }
    if (base === "system") return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return base === "dark" ? "dark" : "light";
  }

  /** Keep the page where it was. Focusing the sticky header otherwise jumps to the top. */
  private place(run: () => void) {
    const view = this.ownerDocument.defaultView;
    if (!view) {
      run();
      return;
    }
    const nodes = new Set<Element>([this.ownerDocument.documentElement, this.ownerDocument.body]);
    if (this.ownerDocument.scrollingElement) nodes.add(this.ownerDocument.scrollingElement);
    let node: HTMLElement | null = this;
    while (node) {
      nodes.add(node);
      node = node.parentElement;
    }
    const marks = [...nodes].map((el) => [el, el.scrollTop] as const);
    const x = view.scrollX;
    const y = view.scrollY;
    const put = () => {
      for (const [el, top] of marks) if (el.scrollTop !== top) el.scrollTop = top;
      if (Math.abs(view.scrollY - y) > 1 || Math.abs(view.scrollX - x) > 1) view.scrollTo(x, y);
    };
    run();
    put();
    view.requestAnimationFrame(() => {
      put();
      view.requestAnimationFrame(put);
    });
  }

  private outerBox(): HTMLElement {
    let node: HTMLElement = this;
    while (node.parentElement && node.parentElement !== document.body && node.parentElement !== document.documentElement) {
      const parent = node.parentElement;
      const sections = [...parent.children].filter((el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE");
      if (sections.length > 1) return node;
      node = parent;
    }
    return node;
  }

  private pin() {
    const cfg = getConfig(this.config);
    const sticky = flag(cfg.sticky);
    const outer = this.outerBox();
    if (this.pinned && this.pinned !== outer) this.release();
    this.pinned = outer;
    outer.style.position = sticky ? "sticky" : "";
    outer.style.top = sticky ? "0" : "";
    outer.style.zIndex = sticky ? "40" : "";
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
    if (!sticky) return;
    let node = outer.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const flow = getComputedStyle(node);
      if (flow.overflowY === "auto" || flow.overflowY === "scroll") break;
      if (flow.overflowY === "hidden" || flow.overflowX === "hidden") {
        node.style.overflow = "clip";
        this.opened.push(node);
      }
      node = node.parentElement;
    }
  }

  private release() {
    if (this.pinned) {
      this.pinned.style.position = this.pinned.style.top = this.pinned.style.zIndex = "";
      this.pinned = null;
    }
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
  }

  @state() private clock = "";
  private clockId = 0;
  protected firstUpdated() {
    const run = () => {
      if (!this.isConnected) { window.clearInterval(this.clockId); return; }
      this.clock = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    };
    run();
    this.clockId = window.setInterval(run, 15000);
  }

  render() {
    const cfg = getConfig(this.config);
    const brand = localizedString(cfg.brand) || ((window as any).Salla?.config?.get?.("store.name") as string) || "";
    const mark = localizedString(cfg.mark);
    const links = getCollectionItems<Record<string, any>>(cfg.links, "links")
      .map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" }))
      .filter((item) => item.label);
    const logo = (this.dark && cfg.logo_dark) || cfg.logo;

    return html`${announceStrips(cfg, "wt", "dial", `wt-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <header class=${`wt-root wt-bar ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <nav class="wt-nav wt-wrap ${this.open ? "is-open" : ""}">
        <a href=${linkHref(cfg.home_url) || "#"} class="wt-logo" aria-label=${brand}>
          ${logo ? html`<img src=${logo} alt=${brand} />` : html`${brand}`}
        </a>
        ${links.length ? html`<ul>${links.map((item, i) => html`<li><a href=${item.url} @click=${() => { this.open = false; }}><small>${localDigits(String(i + 1).padStart(2, "0"))}</small>${item.label}</a></li>`)}</ul>` : nothing}
        <span class="wt-tools">
          <time class="wt-clock" title=${mark}>${localDigits(this.clock)}</time>
          ${this.showMode(cfg) ? html`<button type="button" class="wt-tone" aria-pressed=${this.dark ? "true" : "false"} aria-label=${this.dark ? t({ ar: "التبديل إلى الوضع الفاتح", en: "Switch to light mode" }) : t({ ar: "التبديل إلى الوضع الداكن", en: "Switch to dark mode" })} @mousedown=${(event: Event) => event.preventDefault()} @click=${() => this.place(() => { applyTone(this.dark ? "light" : "dark"); this.dark = currentTone() === "dark"; })}>
          ${this.dark
            ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" /><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" /></g></svg>`
            : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 2.4a9 9 0 1 0 7.1 13.6A8 8 0 0 1 14.5 2.4z" /></svg>`}
        </button>` : nothing}
          <button type="button" class="wt-menu" aria-expanded=${this.open ? "true" : "false"} aria-label=${t({ ar: "القائمة", en: "Menu" })} @click=${() => { this.open = !this.open; }}>☰</button>
        </span>
      </nav>
    </header>`;
  }
}

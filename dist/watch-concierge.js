var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "wt-dark" : scheme === "light" ? "wt-light" : "wt-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Handjet:wght@400;500;600;700&family=Vazirmatn:wght@300;400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("wt-kit-font", on), document.getElementById("wt-fonts")) return;
  const link = document.createElement("link");
  link.id = "wt-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("wt-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--wt-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".wt-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".wt-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#111214; --ink-soft:#33343a; --muted:#7c7b77; --line:#dedad2; --page:#f3f1ec; --card:#fbfaf7; --soft:#e8e4dc; --soft-2:#d9d3c7; --accent:#b08d57; --accent-2:#1f2a44;", DARK = "--ink:#f1ede4; --ink-soft:#cfc9bc; --muted:#8c877c; --line:rgba(241,237,228,.14); --page:#0c0d10; --card:#15161a; --soft:#1d1e23; --soft-2:#26272d; --accent:#c8a96e; --accent-2:#8ea3d1;", baseCss = `
html[data-lp-editing="0"] .wt-empty, html[data-lp-editing="0"] .wt-hint { display: none !important; }
.wt-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.wt-host) { background: #f3f1ec; }
html.wt-mode-light { ${LIGHT} }
html.wt-mode-dark { ${DARK} }
html.wt-mode-dark body:has(.wt-host) { background: #0c0d10; }
.component-card:has(> .wt-host:not(:empty)) { min-height: 0; }
.wt-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--wt-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.wt-kit-font .wt-root { --display:'Handjet', system-ui, sans-serif; --sans:'Vazirmatn', system-ui, sans-serif; font-family: var(--sans); }
.wt-root.wt-light { ${LIGHT} }
.wt-root.wt-dark, html.wt-mode-dark .wt-root.wt-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.wt-mode-light) body:has(.wt-host) { background: #0c0d10; }
  html:not(.wt-mode-light) .wt-root.wt-auto { ${DARK} }
}
.wt-root *, .wt-root *::before, .wt-root *::after { box-sizing: border-box; }
.wt-root img { max-width: 100%; display: block; }
.wt-root :where(a) { color: inherit; text-decoration: none; }
.wt-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.wt-root :where(ul, ol) { padding: 0; list-style: none; }
.wt-root :where(button, a, input, select, textarea) { font: inherit; }
.wt-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.wt-sec { padding-block: clamp(56px, 8vw, 112px); }
.wt-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.wt-head.is-start { margin-inline: 0; text-align: start; }
.wt-lead { color: var(--muted); margin-top: 10px; }
.wt-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.wt-root a.wt-btn, .wt-root button.wt-btn { color: var(--color-primary-reverse, #fff); }
.wt-root a.wt-btn.ghost, .wt-root button.wt-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.wt-root a.wt-btn.ghost:hover, .wt-root button.wt-btn.ghost:hover { border-color: var(--ink); }
.wt-root a.wt-btn.light, .wt-root button.wt-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.wt-btn:focus-visible, .wt-root a:focus-visible, .wt-root button:focus-visible, .wt-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.wt-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.wt-rev.in { opacity: 1; transform: none; }
.wt-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.wt-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.wt-hint { font-size: .72rem; color: var(--muted); }
.wt-kicker { margin: 0 0 8px; font-family: var(--display); font-size: 1rem; letter-spacing: .3em; color: var(--accent); }
.wt-h2 { font-family: var(--display); font-weight: 500; font-size: clamp(2.4rem, 5.4vw, 4rem); line-height: 1.05; }
.wt-btn { border-radius: 999px; padding-inline: 32px; font-weight: 500; letter-spacing: .04em; }
.wt-btn:hover { filter: brightness(1.1); }
.wt-card { background: var(--card); }
@media (prefers-reduced-motion: reduce) {
  .wt-rev { opacity: 1; transform: none; transition: none; }
  .wt-root *, .wt-root *::before, .wt-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="wt-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
function mount(host, id, css2) {
  host.classList.add("wt-host"), injectFonts(), injectStyles("wt-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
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
.wt-wc-acts a::after { content: "↗"; color: #c8a96e; }`, _WatchConcierge = class _WatchConcierge extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "wt-watch-concierge", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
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
};
__name(_WatchConcierge, "WatchConcierge");
let WatchConcierge = _WatchConcierge;
__decorateClass([
  property({ type: Object })
], WatchConcierge.prototype, "config");
typeof WatchConcierge < "u" && WatchConcierge.registerSallaComponent("salla-watch-concierge");
export {
  WatchConcierge as default
};

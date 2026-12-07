var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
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
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "wt-btn ghost" : tone === "light" ? "wt-btn light" : "wt-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="wt-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="wt-head ${extra}">
    ${kicker ? html`<p class="wt-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="wt-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="wt-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="wt-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.wt-ss { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .wt-ss { grid-template-columns: 1.1fr .9fr; } }
.wt-ss-stage { position: relative; display: grid; place-items: center; min-height: 420px; overflow: hidden; background: var(--card); }
.wt-ss-band { position: absolute; top: -10%; bottom: -10%; width: 34%; background: var(--c); transition: background .4s; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
.wt-ss-band::before, .wt-ss-band::after { content: ""; position: absolute; left: 50%; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: rgba(0,0,0,.35); }
.wt-ss-band::before { top: 14%; box-shadow: 0 18px 0 rgba(0,0,0,.35), 0 36px 0 rgba(0,0,0,.35); }
.wt-ss-band::after { bottom: 14%; }
.wt-ss-stage figure { position: relative; width: min(66%, 300px); aspect-ratio: 1; border-radius: 50%; overflow: hidden; box-shadow: 0 30px 50px -30px rgba(0,0,0,.6); background: var(--soft); }
.wt-ss-stage img { width: 100%; height: 100%; object-fit: cover; }
.wt-ss-list { display: grid; gap: 8px; }
.wt-ss-list button { display: grid; grid-template-columns: 28px 1fr auto; gap: 14px; align-items: center; padding: 14px 16px; border: 1px solid var(--line); background: none; color: var(--ink); text-align: start; cursor: pointer; }
.wt-ss-list button i { width: 28px; height: 44px; border-radius: 4px; background: var(--c); }
.wt-ss-list button small { display: block; color: var(--muted); font-size: .78rem; }
.wt-ss-list button.is-on { border-color: var(--ink); background: var(--card); }
.wt-ss-total { display: flex; justify-content: space-between; align-items: center; gap: 14px; margin-top: 10px; }
.wt-ss-total strong { font-family: var(--display); font-size: 2rem; font-weight: 500; }`, _StrapSwap = class _StrapSwap extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.at = 0;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "wt-strap-swap", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), material: localizedString(row.material), color: String(row.color || "#333"), price: numOf(row.price) })).filter((row) => row.name), at = Math.min(this.at, Math.max(0, items.length - 1)), item = items[at], base = numOf(cfg.base_price);
    return html`<section id="straps" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="wt-ss">
          <div class="wt-ss-stage wt-rev" style=${`--c:${item.color}`}><span class="wt-ss-band" aria-hidden="true"></span><figure>${img(cfg.image, localizedString(cfg.title))}</figure></div>
          <div class="wt-rev" style="--i:1">
            <div class="wt-ss-list" role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => {
      this.at = i;
    }}><i aria-hidden="true"></i><span><b>${row.name}</b>${row.material ? html`<small>${row.material}</small>` : nothing}</span><span>${row.price ? `+ ${priceText(row.price)}` : t({ ar: "مشمول", en: "Included" })}</span></button>`)}</div>
            <div class="wt-ss-total" aria-live="polite"><strong>${priceText(base + item.price)}</strong>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_StrapSwap, "StrapSwap");
let StrapSwap = _StrapSwap;
__decorateClass([
  property({ type: Object })
], StrapSwap.prototype, "config");
__decorateClass([
  state()
], StrapSwap.prototype, "at");
typeof StrapSwap < "u" && StrapSwap.registerSallaComponent("salla-strap-swap");
export {
  StrapSwap as default
};

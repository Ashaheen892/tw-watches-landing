import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.wt-rl-media { position: relative; overflow: hidden; background: #111; }
.wt-rl-media > video, .wt-rl-media > img, .wt-rl-media > iframe, .wt-rl-media > .wt-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.wt-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.wt-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.wt-rl-pl { display: grid; gap: 22px; align-items: center; }
@container (min-width: 820px) { .wt-rl-pl { grid-template-columns: minmax(260px, 360px) 1fr; } }
.wt-rl-main { aspect-ratio: 9 / 16; border-radius: 24px; box-shadow: 0 0 0 1px var(--line), 0 40px 60px -44px rgba(0,0,0,.7); }
.wt-rl-list { display: grid; border-top: 1px solid var(--line); }
.wt-rl-list button { display: grid; grid-template-columns: 54px 1fr auto; gap: 14px; align-items: center; padding: 16px 4px; border: 0; border-bottom: 1px solid var(--line); background: none; color: var(--muted); text-align: start; cursor: pointer; }
.wt-rl-list button span { font-family: var(--display); font-size: 1.6rem; }
.wt-rl-list button small { display: block; font-size: .8rem; }
.wt-rl-list button.is-on { color: var(--ink); }
.wt-rl-list button.is-on span { color: var(--accent); }
.wt-rl-list button i { font-style: normal; font-size: .8rem; color: var(--accent); }
.wt-rl-buy { margin-top: 16px; }`;

export default class DialReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="wt-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="wt-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="wt-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "wt-dial-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;

    const clip = clips[at];
    return html`<section id="reels" class=${`wt-root wt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="wt-wrap">
        ${heading(cfg)}
        ${clip ? html`<div class="wt-rl-pl">
          <div class="wt-rl-media wt-rl-main wt-rev">${this.media(clip, at)}</div>
          <div class="wt-rev" style="--i:1">
            <div class="wt-rl-list">${clips.map((row, i) => html`<button type="button" class=${i === at ? "is-on" : ""} aria-pressed=${i === at ? "true" : "false"} @click=${() => { this.at = i; this.active = -1; }}><span>${localDigits(String(i + 1).padStart(2, "0"))}</span><b>${row.name}${row.detail ? html`<small>${row.detail}</small>` : nothing}</b><i>${i === at ? "▶" : ""}</i></button>`)}</div>
            ${clip.button ? html`<div class="wt-rl-buy">${renderCta(clip.button, clip.url)}</div>` : nothing}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

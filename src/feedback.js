// Feedback button and form. Loaded by the tracker only on sites that turned
// feedback on. Renders inside a shadow root, so the site's CSS reaches it only
// through the hooks followLook describes, and its CSS can't leak into the site. "Point at it" lets the visitor click
// the part of the page they mean; the report gets that element's heatmap
// selector and position (never what was typed in it).
// api: selector(element) → string, submit(report) → Promise<{ ok, message }>,
// capture() → called as the form opens, before the visitor clicks anything
// else, so the page snapshot shows what they were looking at.
// hidden() → whether the visitor hid the tab this session, hide() → hides it.
// Returns { open(), isOpen(), remove() }.
//
// The form that asks for a testimonial is here too (renderTestimonial, at the
// end): the same kind of box, drawn with the same pieces.

const DEFAULT_TEXTS = {
  button: "Feedback",
  title: "Send us feedback",
  bug: "Something's wrong",
  idea: "Idea",
  other: "Other",
  placeholder: "What happened, or what would you like?",
  point: "Point at it on the page",
  pointing: "Click the part of the page you mean · Esc to cancel",
  email: "Your email (optional, if you'd like a reply)",
  send: "Send",
  thanks: "Thanks! We've got it.",
  close: "Close",
  hide: "Hide the feedback tab",
};

// The colours the box is drawn in. The owner can pick its background; the
// text, lines and field fills are worked out from that one colour, so a dark
// brand colour gets light text without anyone choosing it and no background
// can leave the widget unreadable. With no background it is the theme's own
// pair, exactly as before. The lines and fills are translucent black or white
// because the box behind them is always solid, so one pair of tints suits
// every hue. Identical in leadform.js, survey.js, notice.js and
// frontend/src/features/widgets/widgetSurface.js — change all five together.
const SURFACE_HEX = /^#[0-9a-f]{6}$/i;
const INK = "#111827";
const PAPER = "#f9fafb";
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
// Decided by contrast rather than a luminance cut, so mid-tones go the right
// way round.
const textOn = (bg) => (contrast(bg, INK) >= contrast(bg, PAPER) ? INK : PAPER);
const surface = (look) => {
  const bg = SURFACE_HEX.test(look.background || "") ? look.background : "";
  if (!bg) {
    return look.theme === "dark"
      ? { deep: true, bg: INK, fg: PAPER, line: "#374151", faint: "#1f2937", fieldLine: "#4b5563", field: "#1f2937", mute: "#1f2937", chip: "#00000066" }
      : { deep: false, bg: "#ffffff", fg: INK, line: "#e5e7eb", faint: "#f3f4f6", fieldLine: "#d1d5db", field: "#ffffff", mute: "#f3f4f6", chip: "#ffffffcc" };
  }
  const fg = textOn(bg);
  const deep = fg === PAPER;
  return {
    deep,
    bg,
    fg,
    line: deep ? "rgba(255,255,255,.22)" : "rgba(0,0,0,.14)",
    faint: deep ? "rgba(255,255,255,.10)" : "rgba(0,0,0,.06)",
    fieldLine: deep ? "rgba(255,255,255,.34)" : "rgba(0,0,0,.24)",
    // A field on a light background reads as paper, not a hole in it.
    field: deep ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.72)",
    mute: deep ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.07)",
    // A chip that floats over whatever is behind it (a close button on an image).
    chip: deep ? "rgba(0,0,0,.4)" : "rgba(255,255,255,.85)",
  };
};

// What the site asks of the widget from its own pages. A theme of "auto" is
// dark when the site marks itself dark on <html> or <body> (a dark or light
// class, or data-theme / data-bs-theme), and otherwise when the visitor's
// system is. The site's own CSS can set three properties on [data-sg-widget],
// or anywhere above it: --sg-bg, which goes through surface() exactly as a
// background picked in the dashboard does, so the text and lines follow it and
// no colour can leave the widget unreadable; --sg-accent; and --sg-font. Those
// names, data-sg-widget and the ::part() names (box, title, label, field,
// button) are a promise to every site that uses them: never rename one. A
// colour is read through a probe element, so any solid CSS colour works; a
// see-through one is ignored, because the derived tints need a solid box
// behind them. draw(look, font) runs now and again whenever the answer
// changes; call update() once the host is on the page and stop() when it
// goes. Identical in leadform.js, survey.js, notice.js and feedback.js —
// siteLook.test.js holds the four together.
const SITE_MARKS = ["class", "data-theme", "data-bs-theme"];
const siteDark = () => {
  for (const node of [document.documentElement, document.body]) {
    if (!node) continue;
    const marks = SITE_MARKS.flatMap((name) => (name === "class" ? [...node.classList] : [node.getAttribute(name)]));
    if (marks.includes("dark")) return true;
    if (marks.includes("light")) return false;
  }
  return Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
};
// Some browsers keep decimals in the channels of a converted colour.
const RGB = /^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/;
const siteColor = (raw, probe) => {
  if (!raw) return "";
  probe.style.color = "";
  probe.style.color = raw;
  const m = probe.style.color && RGB.exec(getComputedStyle(probe).color);
  if (!m || (m[4] !== undefined && Number(m[4]) < 1)) return "";
  return `#${m.slice(1, 4).map((n) => Math.min(255, Math.round(Number(n))).toString(16).padStart(2, "0")).join("")}`;
};
// A font list can't carry anything that would end the declaration it goes
// into, or open a comment or a string that would swallow what comes after it,
// so one with an unclosed quote (or one the length cap cut through) is dropped.
const cleanFont = (raw) => {
  const font = raw.replace(/[{};<>\\/\n\r]/g, "").slice(0, 300).trim();
  return font.split('"').length % 2 && font.split("'").length % 2 ? font : "";
};
// The owner's own class names for this widget (look.css_class), put on the
// host beside data-sg-widget so the site's CSS can single one widget out. Only
// plain class names, at most five (shared/cssClass.js in the backend); anything
// else is skipped rather than reaching the page.
const CLASS_NAME = /^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/;
const siteClasses = (value) => (typeof value === "string" ? value.trim().split(/\s+/).filter((name) => CLASS_NAME.test(name)).slice(0, 5) : []);
const followLook = (kind, host, root, look, draw) => {
  host.setAttribute("data-sg-widget", kind);
  for (const name of siteClasses(look.css_class)) host.classList.add(name);
  const probe = document.createElement("i");
  probe.hidden = true;
  root.append(probe);
  let drawn = "";
  let placed = false;
  const update = () => {
    // A widget the page took away itself (a single-page site moving on) stops
    // listening the next time anything changes.
    if (host.isConnected) placed = true;
    else if (placed) return stop();
    const props = host.isConnected ? getComputedStyle(host) : null;
    const read = (name) => (props ? props.getPropertyValue(name).trim() : "");
    const background = siteColor(read("--sg-bg"), probe);
    const accent = siteColor(read("--sg-accent"), probe);
    const font = cleanFont(read("--sg-font"));
    const seen = {
      ...look,
      theme: look.theme === "auto" ? (siteDark() ? "dark" : "light") : look.theme,
      ...(background && { background }),
      ...(accent && { color: accent }),
    };
    const key = JSON.stringify([seen, font]);
    if (key === drawn) return;
    drawn = key;
    draw(seen, font);
  };
  const media = window.matchMedia?.("(prefers-color-scheme: dark)");
  media?.addEventListener?.("change", update);
  const marks = typeof MutationObserver === "function" ? new MutationObserver(update) : null;
  // The page's own style attribute too: some sites set their colours there.
  if (document.documentElement) marks?.observe(document.documentElement, { attributes: true, attributeFilter: [...SITE_MARKS, "style"] });
  if (document.body) marks?.observe(document.body, { attributes: true, attributeFilter: SITE_MARKS });
  // A stylesheet that arrives after the widget can still set the properties.
  if (document.readyState !== "complete") window.addEventListener("load", update);
  function stop() {
    media?.removeEventListener?.("change", update);
    marks?.disconnect();
    window.removeEventListener("load", update);
  }
  update();
  return { update, stop };
};

// How a popup comes in and goes out, and the page behind it: a widget's
// `motion` ({ in, out, speed, shade, blur, close_outside, nudge }). Every
// value is settled against the tables here, so nothing saved reaches the CSS
// as it came. Kept the same in leadform, survey, notice and feedback
// (test/siteLook.test.js); the dashboard's copy is features/widgets/motion.jsx,
// the backend's shared/animation.js.
const MOTION = {
  zoom: "opacity: 0; transform: scale(.92);",
  fade: "opacity: 0;",
  up: "opacity: 0; transform: translateY(48px);",
  down: "opacity: 0; transform: translateY(-48px);",
  side: "opacity: 0; transform: translateX(64px);",
  none: "",
};
// Milliseconds in, then out.
const SPEEDS = { normal: [400, 220], quick: [240, 150], slow: [650, 360] };
// How dark the page behind goes; unset keeps the widget's own, between the two.
const SHADES = { light: ".2", dark: ".7" };
const listed = (table, key) => typeof key === "string" && Object.prototype.hasOwnProperty.call(table, key);
// `legacy`: a notice's `animation`, from before `motion`. `outside` stays null
// when unset: each widget has its own default for a click beside it.
const motionOf = (motion, legacy) => {
  const m = motion && typeof motion === "object" ? motion : {};
  const into = listed(MOTION, m.in) ? m.in : listed(MOTION, legacy) ? legacy : "zoom";
  return {
    in: into,
    out: listed(MOTION, m.out) ? m.out : into,
    speed: listed(SPEEDS, m.speed) ? m.speed : "normal",
    shade: listed(SHADES, m.shade) ? SHADES[m.shade] : "",
    blur: m.blur === true,
    outside: typeof m.close_outside === "boolean" ? m.close_outside : null,
    nudge: m.nudge === true,
  };
};
// `left`: a widget on the left comes in from the left.
const motionFrom = (name, left) => (name === "side" && left ? MOTION.side.replace("64px", "-64px") : MOTION[name]);
// `mo` is motionOf's. `box` comes in; `shade` fades with it; `dim` is the
// layer that darkens the page, recoloured and blurred as picked; `sheet`: on a
// phone the box is a sheet at the bottom, so it rises from there. A visitor
// who asks for less motion gets a short fade instead of the movement.
const motionCss = (mo, { box, shade = "", dim = "", left = false, sheet = false }) => {
  const [into, out] = SPEEDS[mo.speed];
  const both = shade ? `${box}, ${shade}` : box;
  const outs = shade ? `${box}.out, ${shade}.out` : `${box}.out`;
  return `
  ${mo.in === "none" ? `${both} { animation: none; }` : `${box} { animation: sg-in ${into}ms cubic-bezier(.2,.8,.2,1) backwards; }
  ${shade ? `${shade} { animation: sg-fade-in ${Math.round(into * 0.75)}ms ease-out backwards; }` : ""}`}
  ${mo.out === "none" ? `${outs} { animation: none; }` : `${box}.out { animation: sg-out ${out}ms ease-in forwards; }
  ${shade ? `${shade}.out { animation: sg-fade-out ${out}ms ease-in forwards; }` : ""}`}
  ${dim && (mo.shade || mo.blur) ? `${dim} { ${mo.shade ? `background: rgba(0,0,0,${mo.shade});` : ""}${mo.blur ? " -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);" : ""} }` : ""}
  @keyframes sg-in { from { ${motionFrom(mo.in, left)} } }
  @keyframes sg-out { to { ${motionFrom(mo.out, left)} } }
  @keyframes sg-fade-in { from { opacity: 0; } }
  @keyframes sg-fade-out { to { opacity: 0; } }
  @keyframes sg-rise { from { transform: translateY(100%); } }
  @keyframes sg-sink { to { transform: translateY(100%); } }
  ${sheet ? `@media (max-width: 600px) {
    ${mo.in === "none" ? "" : `${box} { animation-name: sg-rise; }`}
    ${mo.out === "none" ? "" : `${box}.out { animation-name: sg-sink; }`}
  }` : ""}
  @media (prefers-reduced-motion: reduce) {
    ${mo.in === "none" ? "" : `${both} { animation-name: sg-fade-in; animation-duration: 150ms; }`}
    ${mo.out === "none" ? "" : `${outs} { animation-name: sg-fade-out; animation-duration: 150ms; }`}
  }`;
};
// A floating button's one nudge (`.nudge`), `axis` the way it moves: a
// translate, so it adds to a button's own transform rather than replacing it.
const nudgeCss = (axis) => `
  .nudge { animation: sg-nudge .9s ease-in-out 1; }
  @keyframes sg-nudge { 20%, 60% { translate: ${axis}; } 40%, 80% { translate: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .nudge { animation: none; } }`;
// Once a page load for each kind of button, four seconds after it appears,
// and only if it's still showing: a reminder, never a nag.
const nudged = new Set();
const nudge = (node, kind) => {
  if (nudged.has(kind)) return;
  nudged.add(kind);
  setTimeout(() => { if (node.isConnected && !node.hidden && !node.closest?.("[hidden]")) node.classList.add("nudge"); }, 4000);
};
// Plays the way out, then `done`. A timer rather than animationend, which
// never comes without motion.
const motionOut = (mo, nodes, done) => {
  for (const node of nodes) node?.classList.add("out");
  if (mo.out === "none") return done();
  const less = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  setTimeout(done, less ? 160 : SPEEDS[mo.speed][1] + 10);
};

const SYSTEM_FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
// The cookie banner's height on this side of the screen (banner.js keepRoom).
const bannerRoom = (left) => `var(--analytics-banner-${left ? "left" : "right"}, 0px)`;

// `mo`: settings.motion as motionOf settled it. A panel drawn again in place
// (an error, the thank-you) is `.still`: only opening it plays the way in.
const css = (color, s, left, font, mo) => `
  :host { all: initial; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .root { font: 14px/1.4 ${font || SYSTEM_FONT}; color: ${s.fg}; }
  .dock {
    position: fixed; z-index: 2147482999; bottom: calc(96px + ${bannerRoom(left)}); ${left ? "left: 0; align-items: flex-start;" : "right: 0; align-items: flex-end;"}
    display: flex; flex-direction: column; gap: 4px;
  }
  .launch {
    ${left ? "border-radius: 0 8px 8px 0;" : "border-radius: 8px 0 0 8px;"}
    writing-mode: vertical-rl; ${left ? "transform: rotate(180deg);" : ""}
    border: 0; padding: 12px 8px; cursor: pointer; font: 600 13px/1 ${font || "system-ui, sans-serif"}; letter-spacing: .02em;
    background: ${color}; color: #fff; box-shadow: 0 4px 14px rgba(0,0,0,.18);
  }
  .launch:focus-visible { outline: 3px solid ${color}55; outline-offset: 2px; }
  .hide {
    width: 20px; height: 20px; margin: 0 4px; padding: 0; border: 0; border-radius: 50%; cursor: pointer;
    background: rgba(0,0,0,.55); color: #fff; font: 12px/20px system-ui, sans-serif; opacity: .7;
  }
  .hide:hover, .hide:focus-visible { opacity: 1; }
  .panel {
    position: fixed; z-index: 2147483000; bottom: calc(16px + ${bannerRoom(left)}); ${left ? "left: 16px;" : "right: 16px;"}
    width: calc(100vw - 32px); max-width: 360px; padding: 16px; border-radius: 12px;
    background: ${s.bg}; border: 1px solid ${s.line};
    box-shadow: 0 10px 30px rgba(0,0,0,.2); display: flex; flex-direction: column; gap: 12px;
  }
  .head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  h2 { margin: 0; font-size: 16px; font-weight: 600; }
  .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 2px; }
  .x:hover, .x:focus-visible { opacity: 1; }
  .cats { display: flex; flex-wrap: wrap; gap: 6px; }
  .cat {
    flex: 1 1 auto; padding: 7px 10px; border-radius: 8px; cursor: pointer; font: inherit; color: inherit; background: none;
    border: 1px solid ${s.fieldLine};
  }
  .cat[aria-pressed="true"] { border-color: ${color}; background: ${color}22; }
  textarea, input {
    width: 100%; padding: 9px 12px; border-radius: 8px; font: inherit; color: inherit; background: none;
    border: 1px solid ${s.fieldLine};
  }
  textarea { min-height: 90px; resize: vertical; }
  textarea:focus, input:focus { outline: none; border-color: ${color}; }
  .link { border: 0; background: none; color: ${color}; cursor: pointer; font: inherit; padding: 0; text-align: left; }
  .picked { display: flex; align-items: center; gap: 8px; font-size: 13px; opacity: .85; }
  .picked span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .err { color: #dc2626; font-size: 13px; margin: 0; }
  .btn { margin-left: auto; border: 0; border-radius: 8px; padding: 8px 14px; cursor: pointer; font: inherit; font-weight: 600; background: ${color}; color: #fff; }
  .btn[disabled] { opacity: .45; cursor: default; }
  .thanks { margin: 4px 0; font-weight: 600; }
  .credit { margin: 10px 0 0; font-size: 12px; font-weight: 400; opacity: 0.7; }
  .credit a { color: inherit; text-decoration: none; }
  .credit a:hover { text-decoration: underline; }
  .hint {
    position: fixed; z-index: 2147483001; top: 12px; left: 50%; transform: translateX(-50%); max-width: calc(100vw - 24px);
    padding: 8px 14px; border-radius: 99px; background: #111827; color: #fff; font-size: 13px; box-shadow: 0 4px 14px rgba(0,0,0,.25);
  }
  .box { position: fixed; z-index: 2147483000; pointer-events: none; border: 2px solid ${color}; background: ${color}1a; border-radius: 4px; }
  ${motionCss(mo, { box: ".panel", left })}
  .panel.still:not(.out) { animation: none; }
  ${nudgeCss(left ? "6px 0" : "-6px 0")}
`;

const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "text") node.textContent = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  }
  for (const child of children) node.append(child);
  return node;
};

// "Powered by SiteGoose" under the thank-you, on the plans that carry it (the
// collector's `branded`). The words and the address are fixed here, so nothing
// in a site's settings can change them, and it has no part name, so the
// site's CSS doesn't reach it. The same in leadform.js, survey.js and feedback.js.
const credit = () => el("p", { class: "credit" }, [
  el("a", { href: "https://sitegoose.com/?utm_source=powered-by&utm_medium=widget", target: "_blank", rel: "noopener", text: "Powered by SiteGoose" }),
]);

// The shadow root's styles as a constructed sheet, which a site's
// Content-Security-Policy style-src doesn't block (a <style> here would be,
// leaving everything unstyled); a <style> where that isn't supported. Either
// way, set .textContent to restyle.
function shadowStyle(root, text = "") {
  try {
    if (!(root instanceof ShadowRoot)) throw new Error("no shadow root");
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(text);
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    return { set textContent(value) { sheet.replaceSync(value); } };
  } catch {
    const style = document.createElement("style");
    style.textContent = text;
    root.append(style);
    return style;
  }
}

// A short, safe label for the element: its tag and visible text (form fields
// only by their name, never their value).
function describe(target) {
  const tag = target.tagName.toLowerCase();
  const field = /^(input|select|textarea)$/.test(tag);
  const raw = field
    ? target.getAttribute("aria-label") || target.getAttribute("name") || target.getAttribute("placeholder") || ""
    : target.getAttribute("aria-label") || target.innerText || target.getAttribute("alt") || target.getAttribute("title") || "";
  return { tag, text: String(raw).replace(/\s+/g, " ").trim().slice(0, 100) };
}

export function renderFeedback(settings, api) {
  const mo = motionOf(settings.motion);
  const texts = { ...DEFAULT_TEXTS, ...(settings.texts || {}) };
  const categories = (settings.categories || ["bug", "idea", "other"]).filter((c) => ["bug", "idea", "other"].includes(c));

  const host = document.createElement("div");
  host.setAttribute("data-noanalytics", "");
  const root = host.attachShadow({ mode: "open" });
  const style = shadowStyle(root);
  const site = followLook("feedback", host, root, settings, (seen, font) => {
    // Six digits only: the CSS appends a two-digit alpha to it.
    const color = /^#[0-9a-f]{6}$/i.test(seen.color || "") ? seen.color : "#2563eb";
    style.textContent = css(color, surface(seen), settings.position === "left", font, mo);
  });
  const wrap = el("div", { class: "root" });
  root.append(wrap);
  document.body.append(host);
  site.update();

  let panel = null;
  let launch = null;
  let picking = false;
  let stopPicking = null; // ends "point at it", whose listeners are on the page
  let state = { category: categories[0] || "other", message: "", email: "", element: null };

  // The tab's ✕ hides it until the browser tab closes; the site's own link
  // still opens the form.
  if (settings.button !== false && !api.hidden?.()) {
    launch = el("div", { class: "dock" }, [
      el("button", { class: "hide", type: "button", "aria-label": texts.hide, title: texts.hide, text: "✕", onclick: () => {
        api.hide?.();
        launch.remove();
        launch = null;
      } }),
      el("button", { class: "launch", type: "button", text: texts.button, onclick: () => open() }),
    ]);
    wrap.append(launch);
    if (mo.nudge) nudge(launch.lastChild, "feedback");
  }

  const onKey = (e) => {
    if (e.key === "Escape" && panel && !picking) close();
  };

  function close() {
    const going = panel;
    panel = null;
    if (going) motionOut(mo, [going], () => going.remove());
    document.removeEventListener("keydown", onKey, true);
    if (launch) {
      launch.hidden = false;
      launch.lastChild.focus({ preventScroll: true });
    }
  }

  // The visitor clicks the element they mean; the form comes back after.
  function pick() {
    panel.hidden = true;
    picking = true;
    const hint = el("div", { class: "hint", role: "status", text: texts.pointing });
    const box = el("div", { class: "box", hidden: "" });
    wrap.append(hint, box);
    const isOurs = (node) => node === host || host.contains(node);
    const onMove = (e) => {
      const target = e.target;
      if (!target?.getBoundingClientRect || isOurs(target)) return;
      const r = target.getBoundingClientRect();
      box.hidden = false;
      Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    };
    const stop = () => {
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onEsc, true);
      hint.remove();
      box.remove();
      picking = false;
      stopPicking = null;
      if (panel) {
        panel.hidden = false;
        render();
      }
    };
    function onClick(e) {
      const target = e.target;
      if (!target?.tagName || isOurs(target)) return;
      e.preventDefault();
      e.stopPropagation();
      const r = target.getBoundingClientRect();
      const selector = api.selector(target);
      if (selector) {
        state.element = {
          selector, ...describe(target),
          x: Math.round(r.left + window.scrollX), y: Math.round(r.top + window.scrollY),
          w: Math.round(r.width), h: Math.round(r.height),
        };
      }
      stop();
    }
    function onEsc(e) {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      stop();
    }
    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onEsc, true);
    stopPicking = stop;
  }

  function render(error = "") {
    const message = el("textarea", { part: "field", "aria-label": texts.placeholder, placeholder: texts.placeholder, maxlength: "2000" });
    message.value = state.message;
    const send = el("button", { class: "btn", part: "button", type: "submit", text: texts.send });
    const sync = () => {
      state.message = message.value;
      send.disabled = !message.value.trim();
    };
    message.addEventListener("input", sync);
    sync();

    const cats = el("div", { class: "cats", role: "group", "aria-label": texts.title });
    for (const category of categories) {
      cats.append(el("button", {
        class: "cat", part: "field", type: "button", "aria-pressed": String(state.category === category), text: texts[category],
        onclick: () => {
          state.category = category;
          for (const b of cats.children) b.setAttribute("aria-pressed", String(b === cats.children[categories.indexOf(category)]));
        },
      }));
    }

    const pointRow = state.element
      ? el("div", { class: "picked" }, [
        el("span", { text: `✓ ${state.element.text ? `“${state.element.text}”` : `<${state.element.tag}>`}` }),
        el("button", { class: "link", type: "button", text: "✕", "aria-label": "Remove", onclick: () => { state.element = null; render(); } }),
      ])
      : el("button", { class: "link", type: "button", text: `⌖ ${texts.point}`, onclick: pick });

    const email = settings.ask_email ? el("input", { type: "email", part: "field", placeholder: texts.email, "aria-label": texts.email, maxlength: "200" }) : null;
    if (email) {
      email.value = state.email;
      email.addEventListener("input", () => { state.email = email.value; });
    }

    const form = el("form", { class: "panel", part: "box", role: "dialog", "aria-modal": "false", "aria-labelledby": "fb-title" }, [
      el("div", { class: "head" }, [
        el("h2", { part: "title", id: "fb-title", text: texts.title }),
        el("button", { class: "x", type: "button", "aria-label": texts.close, title: texts.close, text: "✕", onclick: close }),
      ]),
      ...(categories.length > 1 ? [cats] : []),
      message,
      pointRow,
      ...(email ? [email] : []),
      ...(error ? [el("p", { class: "err", role: "alert", text: error })] : []),
      el("div", { class: "foot" }, [send]),
    ]);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (send.disabled) return;
      send.disabled = true;
      const result = await api.submit({
        category: state.category, message: state.message.trim(), email: state.email.trim(), element: state.element,
      });
      if (!panel) return;
      if (!result.ok) {
        render(result.message || "Couldn't send it. Please try again.");
        return;
      }
      state = { category: categories[0] || "other", message: "", email: "", element: null };
      // The status is the thank-you alone, so a screen reader isn't read the line under it.
      const done = el("div", { class: "panel still", part: "box" }, [el("p", { class: "thanks", role: "status", text: texts.thanks }), ...(api.branded ? [credit()] : [])]);
      panel.replaceWith(done);
      panel = done;
      setTimeout(() => { if (panel === done) close(); }, 2500);
    });

    if (panel) {
      form.classList.add("still");
      panel.replaceWith(form);
    } else wrap.append(form);
    panel = form;
    if (!error) message.focus({ preventScroll: true });
  }

  function open() {
    if (panel) return;
    try {
      api.capture?.();
    } catch { /* the report goes without a snapshot */ }
    if (launch) launch.hidden = true;
    document.addEventListener("keydown", onKey, true);
    render();
  }

  // Another page's button takes over (the tracker never does this while it's open).
  function remove() {
    document.removeEventListener("keydown", onKey, true);
    panel = null;
    stopPicking?.();
    site.stop();
    host.remove();
  }

  return { open, isOpen: () => Boolean(panel), remove };
}

//. TESTIMONIAL FORM ----------------------------------------------
// A form asking a happy visitor for a few words the site may show: what they
// write, optional stars, their name as it should appear, and a tick that gives
// permission. It lives in this file because it is the same kind of box as the
// feedback form and draws with the same pieces (the surface, the site's own
// look, the thank-you line); a file of its own would have to be let through by
// the first-party proxy in every server package before it could load.
// The permission sentence comes from the collector with the form, never from
// here: what the visitor ticks is the sentence that gets stored.
// api: submit(fields) → Promise<{ ok, message }>, closed(sent), branded.
// Returns { remove() }.
const TESTIMONIAL_TEXTS = {
  title: "Would you say a few words about us?",
  placeholder: "What did you like?",
  stars: "Your rating",
  name: "Name as it should appear",
  role: "Role or company (optional)",
  email: "Email (optional, never shown)",
  send: "Send",
  thanks: "Thank you!",
  close: "Close",
};

// `mo` and `.still` as in the feedback form's css.
const testimonialCss = (color, s, position, font, mo) => `
  :host { all: initial; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .root { font: 14px/1.4 ${font || SYSTEM_FONT}; color: ${s.fg}; }
  .shade { position: fixed; z-index: 2147482999; inset: 0; background: rgba(0,0,0,.4); }
  .panel {
    position: fixed; z-index: 2147483000; width: calc(100vw - 32px); max-width: 380px; overflow: auto;
    ${position === "center" ? "max-height: calc(100vh - 32px); inset: 0; height: fit-content; margin: auto;"
    : `max-height: calc(100vh - 32px - ${bannerRoom(position === "left")}); bottom: calc(16px + ${bannerRoom(position === "left")}); ${position === "left" ? "left: 16px;" : "right: 16px;"}`}
    padding: 16px; border-radius: 12px; background: ${s.bg}; border: 1px solid ${s.line};
    box-shadow: 0 10px 30px rgba(0,0,0,.2); display: flex; flex-direction: column; gap: 12px;
  }
  .head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  h2 { margin: 0; font-size: 16px; font-weight: 600; }
  .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 2px; }
  .x:hover, .x:focus-visible { opacity: 1; }
  .stars { display: flex; gap: 2px; border: 0; padding: 0; margin: 0; }
  .star { border: 0; background: none; padding: 2px; cursor: pointer; font-size: 26px; line-height: 1; color: ${s.fieldLine}; }
  .star[aria-checked="true"], .star.lit { color: ${color}; }
  .star:focus-visible { outline: 2px solid ${color}; outline-offset: 1px; border-radius: 4px; }
  textarea, input[type="text"], input[type="email"] {
    width: 100%; padding: 9px 12px; border-radius: 8px; font: inherit; color: inherit; background: ${s.field};
    border: 1px solid ${s.fieldLine};
  }
  textarea { min-height: 96px; resize: vertical; }
  textarea:focus, input:focus { outline: none; border-color: ${color}; }
  .agree { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; cursor: pointer; }
  .agree input { margin: 2px 0 0; accent-color: ${color}; flex: none; }
  .foot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
  .err { color: ${s.deep ? "#fca5a5" : "#dc2626"}; font-size: 13px; margin: 0; }
  .btn { border: 0; border-radius: 8px; padding: 8px 14px; cursor: pointer; font: inherit; font-weight: 600; background: ${color}; color: #fff; }
  .btn[disabled] { opacity: .45; cursor: default; }
  .thanks { margin: 4px 0; font-weight: 600; }
  .credit { margin: 10px 0 0; font-size: 12px; font-weight: 400; opacity: 0.7; }
  .credit a { color: inherit; text-decoration: none; }
  .credit a:hover { text-decoration: underline; }
  ${position === "center" ? `@media (max-width: 600px) {
    .panel { inset: auto 0 0 0; margin: 0; width: 100%; max-width: none; max-height: 88vh; border-radius: 12px 12px 0 0; border-bottom: 0; }
  }` : ""}
  ${motionCss(mo, { box: ".panel", shade: position === "center" ? ".shade" : "", dim: position === "center" ? ".shade" : "", left: position === "left", sheet: position === "center" })}
  .panel.still:not(.out) { animation: none; }
`;

export function renderTestimonial(form, api) {
  const texts = { ...TESTIMONIAL_TEXTS, ...(form.texts || {}) };
  // No permission sentence, no form: the tick would mean nothing.
  if (!texts.consent) {
    api.closed(false);
    return { remove() {} };
  }
  const position = ["left", "center"].includes(form.position) ? form.position : "right";
  const mo = motionOf(form.motion);

  const host = document.createElement("div");
  host.setAttribute("data-noanalytics", "");
  const root = host.attachShadow({ mode: "open" });
  const style = shadowStyle(root);
  const site = followLook("testimonial", host, root, form, (seen, font) => {
    // Six digits only: the CSS appends a two-digit alpha to it.
    const color = /^#[0-9a-f]{6}$/i.test(seen.color || "") ? seen.color : "#2563eb";
    style.textContent = testimonialCss(color, surface(seen), position, font, mo);
  });
  const wrap = el("div", { class: "root" });
  root.append(wrap);
  document.body.append(host);
  site.update();

  let gone = false;
  let sent = false;
  let state = { text: "", rating: 0, name: "", role: "", email: "", consent: false };

  // `played`: the visitor closed it, so it goes out the way it came in;
  // taken away by the tracker (remove), it just goes.
  const finish = (played) => {
    if (gone) return;
    gone = true;
    document.removeEventListener("keydown", onKey, true);
    site.stop();
    if (played === true) motionOut(mo, [...wrap.querySelectorAll(".panel, .shade")], () => host.remove());
    else host.remove();
  };
  const close = () => {
    if (gone) return;
    finish(true);
    api.closed(sent);
  };
  // A corner form isn't modal: Esc closes it only from inside, not when the
  // visitor is closing the site's own menu.
  function onKey(e) {
    if (e.key === "Escape" && (position === "center" || e.composedPath().includes(host))) close();
  }
  document.addEventListener("keydown", onKey, true);

  function render(error = "") {
    const words = el("textarea", { part: "field", "aria-label": texts.placeholder, placeholder: texts.placeholder, maxlength: "1000" });
    words.value = state.text;
    const field = (key, type, max) => {
      const input = el("input", { type, part: "field", placeholder: texts[key], "aria-label": texts[key], maxlength: String(max) });
      input.value = state[key];
      input.addEventListener("input", () => { state[key] = input.value; sync(); });
      return input;
    };
    const name = field("name", "text", 80);
    const tick = el("input", { type: "checkbox" });
    tick.checked = state.consent;
    const send = el("button", { class: "btn", part: "button", type: "submit", text: texts.send });
    function sync() {
      state.text = words.value;
      state.consent = tick.checked;
      send.disabled = !words.value.trim() || !name.value.trim() || !tick.checked;
    }
    words.addEventListener("input", sync);
    tick.addEventListener("change", sync);
    sync();

    // Five stars as one radio group: arrow keys move, a click on the chosen
    // one takes it back.
    const stars = el("div", { class: "stars", role: "radiogroup", "aria-label": texts.stars });
    const paint = () => [...stars.children].forEach((star, i) => {
      star.setAttribute("aria-checked", String(state.rating === i + 1));
      star.classList.toggle("lit", i < state.rating);
      star.tabIndex = (state.rating ? state.rating === i + 1 : i === 0) ? 0 : -1;
    });
    for (let n = 1; n <= 5; n += 1) {
      stars.append(el("button", {
        class: "star", type: "button", role: "radio", "aria-label": `${n} / 5`, text: "★",
        onclick: () => { state.rating = state.rating === n ? 0 : n; paint(); },
        onkeydown: (e) => {
          const step = ["ArrowRight", "ArrowUp"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowDown"].includes(e.key) ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          state.rating = Math.min(5, Math.max(1, (state.rating || (step > 0 ? 0 : 2)) + step));
          paint();
          stars.children[state.rating - 1].focus();
        },
      }));
    }
    paint();

    const box = el("form", { class: "panel", part: "box", role: "dialog", "aria-modal": String(position === "center"), "aria-labelledby": "tm-title" }, [
      el("div", { class: "head" }, [
        el("h2", { part: "title", id: "tm-title", text: texts.title }),
        el("button", { class: "x", type: "button", "aria-label": texts.close, title: texts.close, text: "✕", onclick: close }),
      ]),
      ...(form.ask_rating ? [stars] : []),
      words,
      name,
      ...(form.ask_role ? [field("role", "text", 100)] : []),
      ...(form.ask_email ? [field("email", "email", 200)] : []),
      el("label", { class: "agree", part: "label" }, [tick, el("span", { text: texts.consent })]),
      ...(error ? [el("p", { class: "err", role: "alert", text: error })] : []),
      el("div", { class: "foot" }, [send]),
    ]);
    box.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (send.disabled) return;
      send.disabled = true;
      const result = await api.submit({
        text: state.text.trim(), rating: form.ask_rating ? state.rating : 0, name: state.name.trim(),
        role: state.role.trim(), email: state.email.trim(), consent: state.consent,
      });
      if (gone) return;
      if (!result.ok) {
        render(result.message || "Couldn't send it. Please try again.");
        return;
      }
      sent = true;
      // The status is the thank-you alone, so a screen reader isn't read the line under it.
      wrap.querySelector(".panel").replaceWith(el("div", { class: "panel still", part: "box" }, [
        el("p", { class: "thanks", role: "status", text: texts.thanks }), ...(api.branded ? [credit()] : []),
      ]));
      setTimeout(close, 2500);
    });

    const old = wrap.querySelector(".panel");
    if (old) {
      box.classList.add("still");
      old.replaceWith(box);
    } else {
      // A click beside it closes it, unless the owner turned that off.
      const shade = el("div", { class: "shade", part: "backdrop", onclick: () => { if (mo.outside !== false) close(); } });
      wrap.append(...(position === "center" ? [shade] : []), box);
    }
    if (!error) words.focus({ preventScroll: true });
  }
  render();

  return { remove: finish };
}

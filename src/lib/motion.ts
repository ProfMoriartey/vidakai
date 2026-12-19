// Shared motion helpers. Every effect checks reducedMotion() and skips to its end state.

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

export const easeInOutCubic = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/** The first coloured background found walking up from an element. */
export function groundColor(el: Element | null): string {
  for (let e = el; e?.nodeType === 1; e = e.parentElement) {
    const c = getComputedStyle(e).backgroundColor;
    if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) return c;
  }
  return getComputedStyle(document.body).backgroundColor || "#b8b4ae";
}

// ---------------------------------------------------------------- pixel grain
// A cover made of 3px cells sits over a picture and is taken away cell by cell.
// "random": pure grain. "diagonal": a soft front from bottom-left to top-right, with
// some grain on the edge so it breathes.

const CELL = 3;

/** Cell indices in the order they disappear. Bucketed by key so it stays fast on big areas. */
function cellOrder(gw: number, gh: number, mode: "random" | "diagonal"): Uint32Array {
  const n = gw * gh;
  const BUCKETS = 2048;
  const GRAIN = 0.4;
  const keys = new Uint16Array(n);
  const counts = new Uint32Array(BUCKETS + 1);
  for (let i = 0; i < n; i++) {
    let k: number;
    if (mode === "random") k = Math.random();
    else {
      const x = (i % gw) / Math.max(1, gw - 1);
      const y = Math.floor(i / gw) / Math.max(1, gh - 1);
      k = (x * 0.5 + (1 - y) * 0.5 + (Math.random() - 0.5) * GRAIN + GRAIN / 2) / (1 + GRAIN);
    }
    const b = Math.min(BUCKETS - 1, Math.max(0, Math.floor(k * BUCKETS)));
    keys[i] = b;
    counts[b + 1]!++;
  }
  for (let b = 0; b < BUCKETS; b++) counts[b + 1]! += counts[b]!;
  const order = new Uint32Array(n);
  for (let i = 0; i < n; i++) order[counts[keys[i]!]!++] = i;
  return order;
}

interface CoverOptions {
  /** What the cover shows: a flat colour, or a picture drawn to fill the box. */
  source: string | CanvasImageSource;
  duration?: number;
  delay?: number;
  mode?: "random" | "diagonal";
  /** Extra darkening drawn over a picture source (0–1), to match a wash under it. */
  wash?: number;
}

/**
 * Put a pixel cover over `host` and dissolve it. Resolves when it is gone.
 * The cover is placed synchronously, so call this before the picture becomes visible.
 */
export function pixelDissolve(host: HTMLElement, opts: CoverOptions): Promise<void> {
  const { source, duration = 850, delay = 0, mode = "random", wash = 0 } = opts;
  return new Promise((resolve) => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h || reducedMotion()) return resolve();
    if (getComputedStyle(host).position === "static") host.style.position = "relative";

    const flat = typeof source === "string";
    const gw = Math.ceil(w / CELL);
    const gh = Math.ceil(h / CELL);
    const cv = document.createElement("canvas");
    cv.className = "px-cover";
    cv.setAttribute("aria-hidden", "true");
    // A flat cover only needs one pixel per cell; a picture needs its real size.
    cv.width = flat ? gw : w;
    cv.height = flat ? gh : h;
    host.appendChild(cv);
    const ctx = cv.getContext("2d")!;

    // The mask: one pixel per cell, opaque where the cover still stands.
    const mask = document.createElement("canvas");
    mask.width = gw;
    mask.height = gh;
    const mctx = mask.getContext("2d")!;
    const img = mctx.createImageData(gw, gh);
    const d = img.data;
    for (let i = 3; i < d.length; i += 4) d[i] = 255;

    let picture: HTMLCanvasElement | null = null;
    if (!flat) {
      picture = document.createElement("canvas");
      picture.width = w;
      picture.height = h;
      const pctx = picture.getContext("2d")!;
      drawCover(pctx, source, w, h);
      if (wash) {
        pctx.fillStyle = `rgba(0,0,0,${wash})`;
        pctx.fillRect(0, 0, w, h);
      }
    }

    const paint = () => {
      mctx.putImageData(img, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (flat) {
        ctx.fillStyle = source;
        ctx.fillRect(0, 0, cv.width, cv.height);
      } else ctx.drawImage(picture!, 0, 0);
      ctx.globalCompositeOperation = "destination-in";
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(mask, 0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = "source-over";
    };
    paint();

    const order = cellOrder(gw, gh, mode);
    const n = order.length;
    let shown = 0;
    const t0 = performance.now() + delay;
    const frame = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / duration));
      const target = Math.floor(easeInOutCubic(k) * n);
      if (target > shown) {
        for (; shown < target; shown++) d[order[shown]! * 4 + 3] = 0;
        paint();
      }
      if (k < 1) requestAnimationFrame(frame);
      else {
        cv.remove();
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
}

/** Draw a picture so it fills w×h, cropped like object-fit: cover. */
export function drawCover(ctx: CanvasRenderingContext2D, src: CanvasImageSource, w: number, h: number) {
  const s = src as HTMLImageElement & HTMLVideoElement;
  const iw = s.naturalWidth || s.videoWidth || w;
  const ih = s.naturalHeight || s.videoHeight || h;
  const sc = Math.max(w / iw, h / ih);
  ctx.drawImage(src, (w - iw * sc) / 2, (h - ih * sc) / 2, iw * sc, ih * sc);
}

// ---------------------------------------------------------------- letters

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";
const ARABIC_GLYPHS = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";
const ARABIC = /[\u0621-\u064A]/;
// Characters that never change: spaces, punctuation and anything that isn't a Latin or Arabic letter or digit.
const KEEP = /[^A-Za-z0-9À-ɏ\u0621-\u064A]/;
/** A random stand-in from the same script, so Arabic flickers through Arabic letters. */
const glyph = (ch: string) => {
  const set = ARABIC.test(ch) ? ARABIC_GLYPHS : GLYPHS;
  return set[Math.floor(Math.random() * set.length)]!;
};

/**
 * Shuffle a link's letters among themselves (same letters, same width), then let them
 * settle in reading order on the real word. About a quarter of a second.
 */
export function scramble(el: HTMLElement, duration = 260) {
  const node = el as HTMLElement & { __scr?: boolean };
  if (node.__scr || reducedMotion()) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const parts: { n: Text; src: string; idx: number[] }[] = [];
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const src = t.nodeValue ?? "";
    const idx: number[] = [];
    for (let i = 0; i < src.length; i++) if (!KEEP.test(src[i]!)) idx.push(i);
    if (idx.length > 1) parts.push({ n: t as Text, src, idx });
  }
  if (!parts.length) return;
  node.__scr = true;
  const ws = el.style.whiteSpace;
  el.style.whiteSpace = "nowrap";
  const t0 = performance.now();
  let last = 0;
  const tick = (now: number) => {
    const k = Math.min(1, (now - t0) / duration);
    if (k >= 1) {
      parts.forEach((p) => (p.n.nodeValue = p.src));
      el.style.whiteSpace = ws;
      node.__scr = false;
      return;
    }
    if (now - last >= 45) {
      last = now;
      parts.forEach((p) => {
        const settled = Math.floor(Math.pow(k, 2.2) * p.idx.length);
        const pool = p.idx.slice(settled).map((i) => p.src[i]!);
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j]!, pool[i]!];
        }
        const out = p.src.split("");
        p.idx.slice(settled).forEach((i, q) => (out[i] = pool[q]!));
        p.n.nodeValue = out.join("");
      });
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Type a word out in reading order; the last few letters flicker through random glyphs
 * until the cursor has moved past them.
 */
export function decode(el: HTMLElement, text: string, duration = 700, delay = 0): Promise<void> {
  return new Promise((resolve) => {
    if (reducedMotion()) {
      el.textContent = text;
      return resolve();
    }
    const TAIL = 3;
    const t0 = performance.now() + delay;
    let last = 0;
    el.textContent = "";
    const tick = (now: number) => {
      const k = (now - t0) / duration;
      if (k < 0) return requestAnimationFrame(tick);
      if (k >= 1) {
        el.textContent = text;
        return resolve();
      }
      if (now - last < 40) return requestAnimationFrame(tick);
      last = now;
      const pos = Math.floor(k * (text.length + TAIL));
      let out = "";
      for (let i = 0; i < Math.min(text.length, pos); i++) {
        const ch = text[i]!;
        out += i >= pos - TAIL && !KEEP.test(ch) ? glyph(ch) : ch;
      }
      el.textContent = out;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/** Briefly flicker some letters of a word that is already there, then settle back. */
export function flicker(el: HTMLElement, duration = 420) {
  const text = el.dataset.text ?? el.textContent ?? "";
  el.dataset.text = text;
  if (reducedMotion()) return;
  const t0 = performance.now();
  const hit = new Set<number>();
  for (let i = 0; i < text.length; i++) if (!KEEP.test(text[i]!) && Math.random() < 0.45) hit.add(i);
  let last = 0;
  const tick = (now: number) => {
    const k = (now - t0) / duration;
    if (k >= 1) {
      el.textContent = text;
      return;
    }
    if (now - last > 50) {
      last = now;
      el.textContent = text
        .split("")
        .map((c, i) => (hit.has(i) && Math.random() > k ? glyph(c) : c))
        .join("");
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

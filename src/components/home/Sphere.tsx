"use client";

import { useEffect, useRef } from "react";
import { decode, reducedMotion } from "~/lib/motion";

type V = [number, number, number];

const norm = (v: V): V => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** A ring: the plane's two in-plane axes, from its normal. */
function ring(n: V) {
  const nn = norm(n);
  const helper: V = Math.abs(nn[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = norm(cross(nn, helper));
  const v = cross(nn, u);
  return { u, v };
}

/**
 * Four great circles tumbling in 3D (orthographic), one marker riding each, one per step.
 * The sphere leans towards the cursor, can be dragged to spin (with inertia), and the ring
 * nearest the cursor thickens. Each ring draws itself in when the sphere comes into view,
 * and its label decodes as it passes.
 */
export default function Sphere({ labels }: { labels: string[] }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const labelEls = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const canvas = cv.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const rings = [ring([0.15, 1, 0.1]), ring([1, 0.25, 0.2]), ring([0.4, -0.5, 1]), ring([-0.8, 0.3, 0.6])];
    const speeds = [0.00018, -0.00014, 0.00022, -0.00011];
    const reduced = reducedMotion();

    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // rotation state: an automatic tumble, the drag (with inertia) and the lean
    let yaw = 0.4;
    let pitch = -0.35;
    let vy = 0;
    let vp = 0;
    let leanX = 0;
    let leanY = 0;
    let tx = 0;
    let ty = 0;
    let drag: { x: number; y: number } | null = null;
    let px = -1;
    let py = -1;
    let hot = -1;
    const widths = rings.map(() => 1);

    let shownAt = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting && !shownAt) {
          shownAt = performance.now();
          labelEls.current.forEach((l, i) => l && void decode(l, labels[i] ?? "", 600, 700 + i * 260));
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      tx = Math.max(-1, Math.min(1, (px / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, (py / r.height) * 2 - 1));
      if (drag) {
        vy = (e.clientX - drag.x) * 0.006;
        vp = (e.clientY - drag.y) * 0.006;
        yaw += vy;
        pitch += vp;
        drag = { x: e.clientX, y: e.clientY };
      }
    };
    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const onUp = () => (drag = null);
    const onLeave = () => {
      px = py = -1;
      tx = ty = 0;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      if (!drag) {
        yaw += vy;
        pitch += vp;
        vy *= 0.94;
        vp *= 0.94;
        if (!reduced) yaw += 0.00012 * dt;
      }
      leanX += (tx * 0.35 - leanX) * 0.06;
      leanY += (ty * 0.25 - leanY) * 0.06;

      const cy = Math.cos(yaw + leanX);
      const sy = Math.sin(yaw + leanX);
      const cp = Math.cos(pitch + leanY);
      const sp = Math.sin(pitch + leanY);
      const rot = (p: V): V => {
        const x = p[0] * cy + p[2] * sy;
        const z = -p[0] * sy + p[2] * cy;
        return [x, p[1] * cp - z * sp, p[1] * sp + z * cp];
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const color = getComputedStyle(canvas).color;
      const R = Math.min(W, H) * 0.44;
      const ox = W / 2;
      const oy = H / 2;

      // which ring is nearest the pointer
      let best = -1;
      let bestD = 28;

      rings.forEach((rg, i) => {
        const start = shownAt ? Math.min(1, Math.max(0, (now - shownAt - i * 220) / 1400)) : reduced ? 1 : 0;
        const drawn = reduced ? 1 : 1 - Math.pow(1 - start, 3);
        const tm = (reduced ? 0 : now * speeds[i]!) + i * 1.3;
        const N = 120;
        const pts: [number, number, number][] = [];
        for (let k = 0; k <= N; k++) {
          const t = tm + (k / N) * Math.PI * 2 * drawn;
          const p = rot([
            rg.u[0] * Math.cos(t) + rg.v[0] * Math.sin(t),
            rg.u[1] * Math.cos(t) + rg.v[1] * Math.sin(t),
            rg.u[2] * Math.cos(t) + rg.v[2] * Math.sin(t),
          ]);
          pts.push([ox + p[0] * R, oy + p[1] * R, p[2]]);
          if (px >= 0) {
            const d = Math.hypot(ox + p[0] * R - px, oy + p[1] * R - py);
            if (d < bestD) {
              bestD = d;
              best = i;
            }
          }
        }
        widths[i]! += ((i === hot ? 2.2 : 1) - widths[i]!) * 0.15;
        ctx.strokeStyle = color;
        // the far half is drawn dashed and lighter
        for (let k = 0; k < pts.length - 1; k++) {
          const a = pts[k]!;
          const b = pts[k + 1]!;
          const back = (a[2] + b[2]) / 2 < 0;
          ctx.globalAlpha = back ? 0.45 : 1;
          ctx.lineWidth = widths[i]!;
          ctx.setLineDash(back ? [3, 4] : []);
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;

        // the marker rides the ring; the label follows it
        if (drawn >= 1) {
          const m = pts[0]!;
          const s = i === hot ? 5 : 3.5;
          ctx.fillStyle = color;
          ctx.fillRect(m[0] - s / 2, m[1] - s / 2, s, s);
          const l = labelEls.current[i];
          if (l) {
            l.style.transform = `translate(${(m[0] + 8).toFixed(1)}px, ${(m[1] - 6).toFixed(1)}px)`;
            l.style.opacity = m[2] < 0 ? "0.5" : "1";
          }
        }
      });
      hot = best;
      raf = requestAnimationFrame(frame);
    };

    // only animate while on screen
    let running = false;
    const vis = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!e?.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    vis.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      vis.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [labels]);

  return (
    <div className="sphere" aria-hidden="true">
      <canvas ref={cv} className="sphere-cv" />
      {labels.map((l, i) => (
        <span key={l} ref={(n) => void (labelEls.current[i] = n)} className="mono sphere-label" />
      ))}
    </div>
  );
}

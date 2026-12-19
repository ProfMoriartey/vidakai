"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useI18n } from "~/i18n/context";
import { fmt } from "~/i18n/format";

type View = "desktop" | "mobile";

// Frame shapes per view. The mobile frame is capped at this width.
const RATIO: Record<View, number> = { desktop: 18 / 34, mobile: 25 / 12 };
const MOBILE_MAX = 320;
const SIZES: Record<View, string> = { desktop: "(max-width: 1024px) 100vw, 640px", mobile: "320px" };

export default function ProjectGallery({
  title,
  desktopImages,
  mobileImages,
}: {
  title: string;
  desktopImages: string[];
  mobileImages: string[];
}) {
  const { locale, t } = useI18n();
  const g = t.gallery;
  const [view, setView] = useState<View>("desktop");
  const [index, setIndex] = useState(0);
  // Every screenshot is mounted at once (stacked, hidden) so it has loaded before it's shown.
  // The first one counts as loaded so the page's main image is never hidden behind a fade.
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set(["desktop:0"]));
  // The screenshot on screen before the last switch. It stays fully visible underneath
  // until the new one has loaded and faded in over it, so the frame never shows through.
  const [under, setUnder] = useState<string | null>(null);
  // True only while the frame resizes after a view switch, so window resizes don't lag.
  const [morphing, setMorphing] = useState(false);
  const [stageWidth, setStageWidth] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => entry && setStageWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const images = view === "desktop" ? desktopImages : mobileImages;
  const shown = Math.min(index, images.length - 1);
  const currentKey = `${view}:${shown}`;
  // What the viewer sees right now: the current screenshot once loaded, else the one under it.
  const visibleKey = loaded.has(currentKey) || !under ? currentKey : under;

  if (!images[shown]) {
    return <div className="gal-empty mono">{g.empty}</div>;
  }

  const show = (nextView: View, nextIndex: number) => {
    const list = nextView === "desktop" ? desktopImages : mobileImages;
    const nextKey = `${nextView}:${Math.min(nextIndex, list.length - 1)}`;
    if (list.length === 0 || nextKey === currentKey) return;
    setUnder(visibleKey);
    if (nextView !== view) setMorphing(true);
    setView(nextView);
    setIndex(nextIndex);
  };

  const go = (d: number) => show(view, (shown + d + images.length) % images.length);

  const frameWidth = stageWidth === null ? null : view === "desktop" ? stageWidth : Math.min(MOBILE_MAX, stageWidth);
  const frameStyle = frameWidth === null ? undefined : { width: frameWidth, height: frameWidth * RATIO[view] };

  const tab = (v: View) => `mono gal-tab ${view === v ? "is-on" : ""}`;

  return (
    <div className="gal">
      <div className="gal-bar">
        <div role="group" aria-label={g.size} className="gal-tabs">
          {(["desktop", "mobile"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} className={tab(v)} onClick={() => show(v, shown)}>
              {v === "desktop" ? g.desktop : g.mobile}
            </button>
          ))}
        </div>
        <p className="mono gal-count" aria-live="polite">
          {shown + 1} / {images.length}
        </p>
      </div>

      <div className="gal-stage">
        <div ref={stageRef} className="gal-fit">
          <div
            style={frameStyle}
            onTransitionEnd={(e) => e.target === e.currentTarget && setMorphing(false)}
            className={`gal-frame ${morphing ? "is-morphing" : ""} ${frameStyle ? "" : view === "desktop" ? "gal-d" : "gal-m"}`}
          >
            {(["desktop", "mobile"] as const).flatMap((v) =>
              (v === "desktop" ? desktopImages : mobileImages).map((src, i) => {
                const key = `${v}:${i}`;
                const isCurrent = key === currentKey;
                const isUnder = key === under && !isCurrent;
                const on = (isCurrent && loaded.has(key)) || isUnder;
                return (
                  <Image
                    key={key}
                    src={src}
                    alt={
                      isCurrent
                        ? fmt(g.alt, { title, view: (v === "desktop" ? g.desktop : g.mobile).toLocaleLowerCase(locale), i: i + 1, n: images.length })
                        : ""
                    }
                    aria-hidden={isCurrent ? undefined : true}
                    fill
                    sizes={SIZES[v]}
                    // Only the incoming screenshot fades; everything else switches instantly while covered.
                    className={`object-cover object-top ${on ? "opacity-100" : "opacity-0"} ${
                      isCurrent ? "z-20" : isUnder ? "z-10" : "z-0"
                    } ${isCurrent && under ? "transition-opacity duration-300 ease-out" : ""}`}
                    priority={key === "desktop:0"}
                    onLoad={() => setLoaded((prev) => (prev.has(key) ? prev : new Set(prev).add(key)))}
                    onTransitionEnd={() => isCurrent && setUnder(null)}
                  />
                );
              }),
            )}
          </div>
        </div>
        {images.length > 1 && (
          <div className="gal-arrows">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={d < 0 ? g.previous : g.next}
                className="gal-arrow"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="rtl:-scale-x-100">
                  <path d={d < 0 ? "M12.5 4.5L7 10l5.5 5.5" : "M7.5 4.5L13 10l-5.5 5.5"} />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

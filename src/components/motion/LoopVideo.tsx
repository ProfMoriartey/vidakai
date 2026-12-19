"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { reducedMotion } from "~/lib/motion";

/**
 * A muted looping clip that stands in for a screenshot. `src` is the path without the
 * extension: <src>.webm, <src>.mp4 and the <src>.jpg poster. It plays only while it is on
 * screen and `active`; a copy hidden with display:none never intersects, so it never loads.
 * With reduced motion it stays on its poster.
 */
const LoopVideo = forwardRef<
  HTMLVideoElement,
  { src: string; active?: boolean; restart?: boolean; className?: string }
>(function LoopVideo({ src, active = true, restart = false, className }, ref) {
  const el = useRef<HTMLVideoElement>(null);
  const seen = useRef(false);
  useImperativeHandle(ref, () => el.current!);

  useEffect(() => {
    const v = el.current;
    if (!v || reducedMotion()) return;
    const sync = () => {
      if (seen.current && active) {
        if (restart && v.paused) v.currentTime = 0;
        v.play().catch(() => undefined); // blocked autoplay leaves the poster
      } else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      seen.current = !!e?.isIntersecting;
      sync();
    });
    io.observe(v);
    sync();
    return () => io.disconnect();
  }, [active, restart]);

  return (
    <video
      ref={el}
      className={className}
      poster={`${src}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={`${src}.webm`} type="video/webm" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
});

export default LoopVideo;

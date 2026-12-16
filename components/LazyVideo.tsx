"use client";

import { useEffect, useRef, useState } from "react";
import { mediaUrl, posterUrl } from "@/lib/media";

type LazyVideoProps = {
  src: string;
  className?: string;
  /** Looping, muted preview that plays only while on screen. */
  autoPlay?: boolean;
  loop?: boolean;
  controls?: boolean;
  label?: string;
};

// Shows a poster until the video scrolls near the viewport, then attaches the
// source. Autoplaying clips pause when scrolled away so off-screen videos
// don't keep decoding or downloading.
export default function LazyVideo({
  src,
  className,
  autoPlay = false,
  loop = false,
  controls = false,
  label,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Runs after the src is attached, so play() has something to play.
  useEffect(() => {
    const el = ref.current;
    if (!el || !autoPlay || !near) return;
    if (inView) el.play().catch(() => {});
    else el.pause();
  }, [autoPlay, near, inView]);

  return (
    <video
      ref={ref}
      src={near ? mediaUrl(src) : undefined}
      poster={posterUrl(src)}
      muted
      loop={loop}
      controls={controls}
      playsInline
      preload={near ? (autoPlay ? "auto" : "metadata") : "none"}
      aria-label={label}
      className={className}
    />
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { worldReel } from "@/content/home";
import { Link } from "@/i18n/navigation";
import { loc } from "@/lib/i18n/loc";

const MOBILE_QUERY = "(max-width: 760px)";

const variants = {
  wide: {
    av1: "/video/videomundo-av1.webm",
    h264: "/video/videomundo-h264.mp4",
    poster: "/video/videomundo-poster.webp",
    width: 2206,
    height: 946,
  },
  tall: {
    av1: "/video/movil-av1.webm",
    h264: "/video/movil-h264.mp4",
    poster: "/video/movil-poster.webp",
    width: 1080,
    height: 1920,
  },
} as const;

type Variant = keyof typeof variants;

export function WorldReel({ locale }: { locale: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const sync = () => setVariant(mq.matches ? "tall" : "wide");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [variant]);

  const media = variant ? variants[variant] : null;

  return (
    <section className="world-reel" aria-labelledby="world-reel-title">
      <div className="world-reel-shadow" aria-hidden />
      <div className="world-reel-seam" aria-hidden />
      <div className="world-reel-stage">
        {media ? (
          <video
            key={variant}
            ref={videoRef}
            className="world-reel-video"
            poster={media.poster}
            width={media.width}
            height={media.height}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden
            tabIndex={-1}
          >
            <source src={media.av1} type='video/webm; codecs="av01.0.08M.10"' />
            <source src={media.h264} type="video/mp4" />
          </video>
        ) : null}
        <div className="world-reel-veil" aria-hidden />
      </div>

      <div className="world-reel-copy">
        <Reveal>
          <p className="world-reel-kicker">{loc(worldReel.kicker, locale)}</p>
          <h2 id="world-reel-title" className="world-reel-title">
            {loc(worldReel.titleLead, locale)} <em>{loc(worldReel.titleAccent, locale)}</em>
          </h2>
          <p className="world-reel-lede">{loc(worldReel.lede, locale)}</p>
          <Link className="world-reel-cta" href="/services">
            {loc(worldReel.cta, locale)}
            <span aria-hidden className="world-reel-cta-arrow">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/**
 * Background music: a pill in the corner with a record that spins while the
 * track plays. Silent until the visitor presses play (browsers block autoplay
 * with sound, and nothing is downloaded before then). Lives in the root
 * layout, so the music carries on across page changes.
 */
export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4); // quiet by default: it is background music
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);

  // The footer is light, so the pill flips to dark once the footer is behind it.
  useEffect(() => {
    const footer = document.querySelector(".footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOverFooter(entry.isIntersecting),
      { rootMargin: "0px 0px -46px 0px" }, // 46px: the pill's middle, measured from the bottom
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    // play() rejects if the file cannot load; the button then simply stays on "play".
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const className = ["music", playing && "is-playing", overFooter && "is-inverted"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <button
        type="button"
        className="music__toggle"
        aria-label="Background music"
        aria-pressed={playing}
        onClick={toggle}
      >
        <span className="music__disc" aria-hidden="true" />
        <svg className="music__icon" viewBox="0 0 12 12" aria-hidden="true">
          {playing ? (
            <path d="M2 1.5h3v9H2zM7 1.5h3v9H7z" />
          ) : (
            <path d="M2.5 1.2v9.6L11 6z" />
          )}
        </svg>
      </button>

      <div className="music__reveal music__reveal--title">
        <div className="music__now">
          <span className="music__bars" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="music__title">{site.music.title}</span>
        </div>
      </div>

      <div className="music__reveal music__reveal--volume">
        <div className="music__vol">
          <label className="sr-only" htmlFor="music-volume">
            Music volume
          </label>
          <input
            id="music-volume"
            className="music__volume"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>
      </div>

      <audio
        ref={audio}
        src={site.music.src}
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </div>
  );
}

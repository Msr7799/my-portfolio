"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";

/** A functional glass slider with a texture extracted from the supplied shader video. */
export default function ThemeSwitch() {
  const { theme, toggleTheme, isRTL } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  const isDark = theme === "dark";
  const label = isRTL ? "الوضع الليلي" : "Dark mode";
  const action = isRTL
    ? isDark ? "التبديل للوضع النهاري" : "التبديل للوضع الليلي"
    : isDark ? "Switch to light mode" : "Switch to dark mode";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let inView = false;
    let disposed = false;
    const syncPlayback = () => {
      if (disposed) return;
      if (inView && !document.hidden && !motion.matches && !connection?.saveData) {
        if (!video.getAttribute("src")) video.src = "/assets/effects/teal-particles.mp4";
        // Autoplay may be denied by the browser; the poster remains the static texture.
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={action}
      onClick={toggleTheme}
      className="theme-switch"
      data-state={isDark ? "night" : "day"}
      dir="ltr"
    >
      <span className="theme-switch-track" aria-hidden="true">
        <video
          ref={videoRef}
          className="theme-switch-texture"
          poster="/assets/effects/teal-particles.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <span className="theme-switch-light" />
      </span>
      <span className="theme-switch-label" aria-hidden="true">{isDark ? "NIGHT" : "DAY"}</span>
      <span className="theme-switch-thumb" aria-hidden="true">
        <span className="theme-switch-grip">
          {Array.from({ length: 15 }, (_, i) => <span key={i} />)}
        </span>
        <span className="theme-switch-lens">
          <Moon className="theme-switch-moon" size={16} strokeWidth={1.5} />
          <Sun className="theme-switch-sun" size={16} strokeWidth={1.5} />
        </span>
      </span>
    </button>
  );
}

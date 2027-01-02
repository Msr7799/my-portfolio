"use client";

import { useReducedMotionPreference } from "@/hooks/usePerformance";
import { useEffect, useRef } from "react";

export default function ProjectVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
    const reducedMotion = useReducedMotionPreference();
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video || reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Native controls remain available when the browser denies autoplay.
        void video.play().catch(() => {});
    }, [reducedMotion, src]);

    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            aria-label={label}
            muted
            controls
            playsInline
            preload="none"
            className="aspect-video w-full bg-black"
        />
    );
}

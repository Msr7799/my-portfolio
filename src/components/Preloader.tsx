"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
const IconCloud = dynamic(() => import("@/components/ui/icon-cloud").then(m => m.IconCloud), { ssr: false });
import { Progress, ProgressLabel, ProgressValue, ProgressTrack } from "@/components/ui/progress";

interface PreloaderProps {
    onComplete: () => void;
}

const images = [
    "/assets/tech/Android-Studio.svg",
    "/assets/tech/bootstrap.svg",
    "/assets/tech/cloudinary.png",
    "/assets/tech/colab.svg",
    "/assets/tech/css.svg",
    "/assets/tech/Dart.svg",
    "/assets/tech/dj.svg",
    "/assets/tech/docker.svg",
    "/assets/tech/Figma.svg",
    "/assets/tech/firebase.svg",
    "/assets/tech/flask.svg",
    "/assets/tech/flutter.svg",
    "/assets/tech/Git.svg",
    "/assets/tech/github.svg",
    "/assets/tech/Godot-Engine.svg",
    "/assets/tech/google-cloud.svg",
    "/assets/tech/google-play.svg",
    "/assets/tech/html.svg",
    "/assets/tech/ios.svg",
    "/assets/tech/javascript.svg",
    "/assets/tech/linux.svg",
    "/assets/tech/Markdown.svg",
    "/assets/tech/Microsoft.svg",
    "/assets/tech/MongoDB.svg",
    "/assets/tech/neon-DB.svg",
    "/assets/tech/Nextjs.svg",
    "/assets/tech/node.js.svg",
    "/assets/tech/Oracle.svg",
    "/assets/tech/postgresql.svg",
    "/assets/tech/postman.svg",
    "/assets/tech/Powershell.svg",
    "/assets/tech/python.svg",
    "/assets/tech/react.svg",
    "/assets/tech/SQLite.svg",
    "/assets/tech/TailwindCSS.png",
    "/assets/tech/typescript.svg",
    "/assets/tech/vercel.svg",
    "/assets/tech/vscode.svg",
    "/assets/tech/Vite.svg",
    "/assets/tech/Kotlin.svg",
    "/assets/tech/Gradle.svg",
];

const facts = [
    "Developers spend 80% thinking, 20% coding.",
    "Average developer drinks 4 cups of coffee daily.",
    "Even top devs write 15-50 bugs per 1000 lines.",
    "65% of developers prefer coding at night.",
    "Developers learn new tech every 2-5 years."
];

const introImages = images.slice(0, 6);

export default function Preloader({ onComplete }: PreloaderProps) {
    const [currentFact, setCurrentFact] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Rotate short intro facts
        const factInterval = setInterval(() => {
            setCurrentFact((prev) => (prev + 1) % facts.length);
        }, 350);

        // Brief decorative intro progress
        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) return 100;
                return Math.min(100, prev + 20);
            });
        }, 100);

        // Hide the non-blocking intro
        const hideTimer = setTimeout(() => {
            setProgress(100);
            setIsVisible(false);
            
        }, 550);

        const completeTimer = window.setTimeout(onComplete, 750);
        return () => {
            clearTimeout(completeTimer);
            clearInterval(factInterval);
            clearInterval(progressInterval);
            clearTimeout(hideTimer);
        };
    }, [onComplete]);

    if (!isVisible) {
        return null;
    }

    return (
        <div aria-hidden="true" className="portfolio-intro pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[min(320px,90vw)] rounded-2xl border border-[var(--border-color)] bg-[var(--background-card)] p-3 shadow-lg flex flex-col items-center justify-center">
            {/* IconCloud - Always rendered immediately */}
            <div
                className="relative flex items-center justify-center mb-1"
                style={{ width: '85px', height: '85px' }}
            >
                <IconCloud images={introImages} />
            </div>

            {/* Progress Bar */}
            <div className="w-full px-2 mb-2">
                <Progress value={progress}>
                    <div className="flex items-center justify-between mb-3">
                        <ProgressLabel className="text-[var(--foreground-muted)] text-xs uppercase tracking-wider">
                            Loading Experience
                        </ProgressLabel>
                        <ProgressValue className="text-[var(--foreground)] font-mono text-sm" />
                    </div>
                    <ProgressTrack
                        className="h-1.5 bg-[var(--background-card)] border border-[var(--border-color)]"
                        indicatorClassName="bg-gradient-to-r from-[var(--primary-start)] via-[var(--primary-end)] to-[var(--accent)]"
                    />
                </Progress>
            </div>

            {/* Facts Area - with proper spacing from progress bar */}
            <div className="text-center max-w-md mx-auto px-4">
                <p className="text-xs font-semibold text-[var(--foreground)] mb-1">Did you know?</p>
                <div className="min-h-8 flex items-center justify-center">
                    <p
                        key={currentFact}
                        className="text-[10px] text-[var(--foreground-subtle)] leading-relaxed animate-fade-in"
                    >
                        {facts[currentFact]}
                    </p>
                </div>
            </div>
        </div>
    );
}


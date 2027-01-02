"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useReducedMotionPreference } from "@/hooks/usePerformance";
import { projectPath, projects, type Project } from "@/lib/projects";

function ProjectVideoTeaser({ src }: { src: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { amount: 0.6 });

    return (
        <span ref={ref} className="pointer-events-none absolute inset-0" aria-hidden="true">
            {inView && (
                <video src={src} autoPlay muted playsInline className="h-full w-full object-cover" />
            )}
        </span>
    );
}

export default function ProjectsSection() {
    const { t, isRTL } = useApp();
    const reducedMotion = useReducedMotionPreference();
    const ref = useRef(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    const carouselFrame = useRef(0);
    const isInView = useInView(ref, { once: true, amount: 0.1 });
    const [activeFilter, setActiveFilter] = useState("All");
    const [activeSlide, setActiveSlide] = useState(0);

    const categories = [t("all"), t("webApps"), t("mobile"), t("api")];
    const categoryMap: Record<string, string> = {
        [t("all")]: "All",
        [t("webApps")]: "Web Apps",
        [t("mobile")]: "Mobile",
        [t("api")]: "API"
    };

    const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

    // Reset active slide when filter changes
    useEffect(() => {
        const resetTimer = window.setTimeout(() => {
            setActiveSlide(0);
            if (carouselRef.current) {
                carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
            }
        }, 0);

        return () => window.clearTimeout(resetTimer);
    }, [activeFilter]);

    // At most one update per frame, with constant-time geometry for equal-width slides.
    useEffect(() => () => window.cancelAnimationFrame(carouselFrame.current), []);
    const handleScroll = useCallback(() => {
        if (carouselFrame.current) return;
        carouselFrame.current = window.requestAnimationFrame(() => {
            carouselFrame.current = 0;
            const container = carouselRef.current;
            if (!container || window.matchMedia("(min-width: 640px)").matches) return;
            const first = container.children[0]?.getBoundingClientRect();
            const second = container.children[1]?.getBoundingClientRect();
            if (!first || !second) { setActiveSlide(0); return; }
            const center = container.getBoundingClientRect().left + container.clientWidth / 2;
            const step = second.left - first.left;
            if (!step) return;
            const index = Math.round((center - first.left - first.width / 2) / step);
            setActiveSlide(Math.max(0, Math.min(index, filteredProjects.length - 1)));
        });
    }, [filteredProjects.length]);

    // Scroll to specific slide
    const scrollToSlide = (index: number) => {
        if (carouselRef.current) {
            const container = carouselRef.current;
            const card = container.children[index];
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const parent = container.getBoundingClientRect();
            const left = rect.left + rect.width / 2 - (parent.left + parent.width / 2);
            container.scrollBy({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        }
    };

    // Project Card Component
    const renderProjectCard = (project: Project) => (
        <Link href={projectPath(project.slug, isRTL)} prefetch={false} className={`relative rounded-2xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] bg-[var(--background-glass)] border border-[var(--border-color)] backdrop-blur-xl transition-colors duration-300 hover:border-[var(--accent)]/50 h-full flex flex-col`}>
            {/* Featured Badge */}
            {project.featured && (
                <div className={`absolute top-3 ${isRTL ? "left-3" : "right-3"} z-10 px-2.5 py-1 rounded-full bg-gradient-to-r from-[var(--primary-start)] to-[var(--primary-end)] text-white text-[10px] font-medium shadow-lg`}>
                    ⭐ {t("featured")}
                </div>
            )}

            {project.image && (
                <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-52">
                    <Image src={project.image} alt="" fill sizes="(max-width: 639px) 85vw, (max-width: 1023px) 50vw, 420px" className="object-cover" unoptimized={project.image.endsWith(".gif")} />
                    {project.videoTeaser && !reducedMotion && <ProjectVideoTeaser src={project.videoTeaser} />}
                    {project.video && (
                        <span className="absolute bottom-3 end-3 grid h-11 w-11 place-items-center rounded-full bg-black/65 text-white" aria-hidden="true">
                            <Play className="h-5 w-5 fill-current" />
                        </span>
                    )}
                </div>
            )}

            {/* Content */}
            <div className="p-5 sm:p-6 flex flex-col flex-grow">
                <h3 className={`text-lg font-bold text-[var(--foreground)] mb-2 ${isRTL ? "text-right" : "text-left"}`}>
                    {isRTL ? project.titleAr : project.title}
                </h3>
                {(project.playStoreUrl || project.playStoreComingSoon) && (
                    <p className={`mb-2 text-xs font-semibold text-[var(--accent)] ${isRTL ? "text-right" : "text-left"}`}>
                        {project.playStoreUrl
                            ? (isRTL ? "متاحة الآن على Google Play" : "Now on Google Play")
                            : (isRTL ? "قريبًا على Google Play" : "Coming soon to Google Play")}
                    </p>
                )}
                <p className={`text-[var(--foreground-muted)] text-xs sm:text-sm mb-4 line-clamp-2 flex-grow ${isRTL ? "text-right" : "text-left"}`}>
                    {isRTL ? project.descriptionAr : project.description}
                </p>
                <div className={`flex flex-wrap gap-2 mb-4 ${isRTL ? "justify-end" : "justify-start"}`}>
                    {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="theme-accent-label px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[10px] font-medium">{tag}</span>
                    ))}
                </div>

                <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                    {isRTL ? "تفاصيل المشروع" : "Project details"}
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </span>
            </div>
        </Link>
    );

    return (
        <section id="projects" className="relative py-16 sm:py-20 overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-80 sm:w-[600px] h-80 sm:h-[600px] bg-gradient-to-tr from-[var(--primary-start)]/10 to-transparent blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10" ref={ref}>
                {/* Section Header */}
                <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.4 }} className="text-center mb-10">
                    <span className="theme-accent-label inline-block px-4 py-2 rounded-full bg-[var(--accent)]/10 text-xs font-medium mb-3">{t("myPortfolio")}</span>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                        <span className="section-heading-text">{t("featuredProjects")}</span>
                    </h2>
                    <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto text-sm sm:text-base">{t("projectsDesc")}</p>
                </motion.div>

                {/* Filter Tabs */}
                <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.4, delay: 0.1 }} className={`flex flex-wrap justify-center gap-3 mb-10 ${isRTL ? "flex-row-reverse" : ""}`}>
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(categoryMap[category] || category)}
                            className={`px-5 py-2 rounded-full font-medium text-xs sm:text-sm transition-all ${activeFilter === (categoryMap[category] || category)
                                ? "bg-gradient-to-r from-[var(--primary-end)] via-[var(--primary-start)] to-[var(--primary-start)] text-white shadow-lg shadow-[var(--primary-end)]/30"
                                : "bg-[var(--background-glass)] text-[var(--foreground-muted)] border border-[var(--border-color)] hover:border-[var(--accent)]/50"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* One responsive list, retaining the original reveal animation. */}
                <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.4, delay: 0.2 }}>
                    <div
                        ref={carouselRef}
                        onScroll={handleScroll}
                        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-6 px-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:snap-none"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {filteredProjects.map((project) => (
                            <div key={project.slug} className="min-w-[85%] snap-center sm:min-w-0 group">
                                {renderProjectCard(project)}
                            </div>
                        ))}
                    </div>

                    {/* Dots Navigation */}
                    <div className="flex flex-wrap justify-center gap-2 mt-4 sm:hidden">
                        {filteredProjects.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToSlide(index)}
                                className={`w-2 h-2 rounded-full transition-all ${activeSlide === index
                                    ? 'w-6 bg-gradient-to-r from-[var(--primary-start)] to-[var(--primary-end)]'
                                    : 'bg-[var(--border-color)] hover:bg-[var(--accent)]/50'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Swipe Hint */}
                    <p className="text-center text-[var(--foreground-subtle)] text-xs mt-3 flex items-center justify-center gap-1 sm:hidden">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                        </svg>
                        {isRTL ? "اسحب لرؤية المزيد" : "Swipe to see more"}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </p>
                </motion.div>

                {/* View More */}
                <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.4, delay: 0.3 }} className="text-center mt-12">
                    <a
                        href="https://github.com/MSR7799"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center cursor-pointer gap-2 px-6 py-3 rounded-full border-2 border-[var(--border-color)] text-[var(--foreground)] font-medium hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 transition-all ${isRTL ? "flex-row-reverse" : ""}`}
                    >
                        {t("viewMoreGithub")}
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    </a>
                </motion.div>
            </div>

        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { useState, useEffect } from "react";

export default function Footer() {
    const { t, isRTL, language } = useApp();
    const currentYear = new Date().getFullYear();
    const [visitorCount, setVisitorCount] = useState<number | null>(null);

    useEffect(() => {
        // Simple visitor counter using localStorage
        // In production, you would use a backend API or service like CountAPI
        const incrementVisitor = () => {
            const storageKey = "portfolio_visitor_count";
            const lastVisitKey = "portfolio_last_visit";
            const lastVisit = localStorage.getItem(lastVisitKey);
            const now = Date.now();

            // Only count as new visit if more than 1 hour since last visit
            const oneHour = 60 * 60 * 1000;
            let count = parseInt(localStorage.getItem(storageKey) || "0", 10);

            if (!lastVisit || (now - parseInt(lastVisit, 10)) > oneHour) {
                count += 1;
                localStorage.setItem(storageKey, count.toString());
                localStorage.setItem(lastVisitKey, now.toString());
            }

            setVisitorCount(count);
        };

        try {
            incrementVisitor();
        } catch (error) {
            // This optional local counter must not prevent the site from opening
            // when browser privacy settings deny storage or its quota is full.
            if (!(error instanceof DOMException) || !["SecurityError", "QuotaExceededError"].includes(error.name)) {
                throw error;
            }
        }
    }, []);

    const navItems = [
        { name: t("home"), href: "#home" },
        { name: t("about"), href: "#about" },
        { name: t("skills"), href: "#skills" },
        { name: t("projects"), href: "#projects" },
        { name: t("contact"), href: "#contact" },
    ];

    return (
        <footer className="relative py-8 sm:py-12 border-t border-[var(--border-color)]">
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-start)]/5 to-transparent" />

            <div className="container mx-auto px-6 sm:px-8 relative">
                <div className={`flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 ${isRTL ? "md:flex-row-reverse" : ""}`}>
                    {/* Logo */}
                    <motion.div whileHover={{ scale: 1.05 }} className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className="relative w-8 h-8 rounded-lg overflow-hidden">
                            <Image src="/portfolio-logo.svg" alt="Logo" fill className="object-contain" />
                        </div>
                        <span className="footer-brand-name text-base font-bold">
                            {language === "ar" ? "محمد الرميحي" : "Mohamed Alromaihi"}
                        </span>
                    </motion.div>

                    {/* Links */}
                    <div className={`flex flex-wrap justify-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                        {navItems.map((item) => (
                            <Link key={item.name} href={item.href} className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors text-xs sm:text-sm">
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Social Links */}
                    <div className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <a href="https://github.com/MSR7799" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-[var(--background-glass)] border border-[var(--border-color)] flex items-center justify-center text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]/50 transition-all">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                        </a>
                        <a href="mailto:MMALROMAIHI99@GMAIL.COM" className="w-8 h-8 rounded-lg bg-[var(--background-glass)] border border-[var(--border-color)] flex items-center justify-center text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]/50 transition-all">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        </a>
                        <a href="https://wa.me/97337925259?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%3A%20" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-[var(--background-glass)] border border-[var(--border-color)] flex items-center justify-center text-[var(--foreground-muted)] hover:text-[#25D366] hover:border-[#25D366]/50 transition-all">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                        </a>
                    </div>
                </div>

                {/* Copyright */}
                <div className={`mt-6 pt-6 border-t border-[var(--border-color)] text-center ${isRTL ? "font-cairo" : ""}`}>
                    <p className="text-[var(--foreground-subtle)] text-xs sm:text-sm">
                        © {currentYear} {language === "ar" ? "محمد سعود الرميحي" : "Mohamed Saud Alromaihi"}. {t("allRightsReserved")}
                    </p>
                    <p className="text-[var(--foreground-subtle)] text-[10px] sm:text-xs mt-2 opacity-70">
                        {t("builtWith")}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm">
                        <Link href={isRTL ? "/ar/privacy" : "/privacy"} className="text-[var(--foreground-muted)] underline hover:text-[var(--foreground)]">
                            {t("privacyPolicy")}
                        </Link>
                    </p>

                    {/* Hidden Visitor Counter - disguised as a subtle design element */}
                    {visitorCount !== null && (
                        <div
                            className="mt-4 inline-flex items-center gap-1.5 opacity-30 hover:opacity-50 transition-opacity cursor-default select-none"
                            title=""
                        >
                            <span className="w-2 h-2 rounded-full bg-[var(--foreground-subtle)]" />
                            <span className="text-[10px] text-[var(--foreground-subtle)] font-mono tracking-widest">
                                {visitorCount.toString().padStart(6, '0')}
                            </span>
                            <span className="w-2 h-2 rounded-full bg-[var(--foreground-subtle)]" />
                        </div>
                    )}
                </div>
            </div>
        </footer>
    );
}


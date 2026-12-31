"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { FileText } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
const WeatherWidget = dynamic(() => import("./WeatherWidget"), { ssr: false });
import ThemeSwitch from "./ThemeSwitch";
import { DesktopSiteLinksMenu, MobileSiteLinksMenu } from "./SiteLinksMenu";

export default function Header() {
  const { language, toggleLanguage, t, isRTL } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [weatherReady, setWeatherReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setWeatherReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const navItems = [
    { name: t("home"), href: "#home" },
    { name: t("about"), href: "#about" },
    { name: t("skills"), href: "#skills" },
    { name: t("projects"), href: "#projects" },
    { name: t("contact"), href: "#contact" },
  ];

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 50);
      const sections = ["home", "about", "skills", "projects", "contact"];
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 150) {
          setActiveSection(section);
          break;
        }
      }
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-[var(--background)]/90 backdrop-blur-xl border-b border-[var(--border-color)]" : "bg-transparent"
        }`}
    >
      <nav className={`container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link href="#home" className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 overflow-hidden rounded-xl">
              <Image src="/portfolio-logo.svg" alt="Mohamed Alromaihi Logo" fill sizes="(max-width: 639px) 40px, 48px" className="object-contain" priority />
            </div>
            <span className="header-brand-name hidden sm:block text-base sm:text-lg font-bold">
              {isRTL ? "محمد الرميحي" : "Mohamed Alromaihi"}
            </span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className={`hidden xl:flex items-center gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
          {navItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className={`relative px-3 py-2 rounded-lg font-medium text-sm transition-all ${activeSection === item.href.replace("#", "") ? "text-white" : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                  }`}
              >
                {activeSection === item.href.replace("#", "") && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[var(--primary-end)] via-[var(--primary-start)] to-[var(--primary-start)] shadow-lg shadow-[var(--primary-end)]/25"
                    transition={{ type: "spring", duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            </motion.div>
          ))}
          <DesktopSiteLinksMenu isRTL={isRTL} />
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
          {weatherReady && <WeatherWidget />}
          {/* Language Toggle */}
          <motion.button
            onClick={toggleLanguage}
            type="button"
            aria-label={isRTL ? "Switch to English" : "التبديل إلى العربية"}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 p-0 rounded-xl bg-[var(--background-glass)] border border-[var(--border-color)] flex items-center justify-center text-sm font-bold hover:border-[var(--accent)]/50 transition-all"
          >
            {language === "en" ? "ع" : "EN"}
          </motion.button>

          <ThemeSwitch />

          {/* Download CV - Desktop */}
          <motion.a
            href="/assets/MOHAMED-SAUD-ALROMAIHI.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[var(--primary-end)] via-[var(--primary-start)] to-[var(--primary-start)] text-white font-medium text-sm shadow-lg shadow-[var(--primary-end)]/30 hover:shadow-[var(--accent)]/35 transition-shadow"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {t("downloadCV")}
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            type="button"
            aria-label={isRTL ? "فتح قائمة التنقل" : "Toggle navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="xl:hidden relative w-10 h-10 p-0 flex flex-col items-center justify-center gap-1.5"
          >
            <motion.span animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 6 : 0 }} className="w-6 h-0.5 bg-[var(--foreground)] rounded-full origin-center" />
            <motion.span animate={{ opacity: isMobileMenuOpen ? 0 : 1 }} className="w-6 h-0.5 bg-[var(--foreground)] rounded-full" />
            <motion.span animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -6 : 0 }} className="w-6 h-0.5 bg-[var(--foreground)] rounded-full origin-center" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-[var(--background)]/98 backdrop-blur-xl border-t border-[var(--border-color)]"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-2">
              {navItems.map((item, index) => (
                <motion.div key={item.name} initial={{ opacity: 0, x: isRTL ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg font-medium transition-all ${activeSection === item.href.replace("#", "") ? "bg-gradient-to-r from-[var(--primary-end)] via-[var(--primary-start)] to-[var(--primary-start)] text-white" : "text-[var(--foreground-muted)] hover:bg-[var(--background-glass)]"
                      }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <MobileSiteLinksMenu isRTL={isRTL} onNavigate={() => setIsMobileMenuOpen(false)} />
              <motion.a
                href="/assets/MOHAMED-SAUD-ALROMAIHI.pdf"
                download
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-center gap-2 mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-[var(--primary-end)] via-[var(--primary-start)] to-[var(--primary-start)] text-white font-medium shadow-lg shadow-[var(--primary-end)]/25"
              >
                <FileText className="w-5 h-5" /> {t("downloadCV")}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

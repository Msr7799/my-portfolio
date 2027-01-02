"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Layers3, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useReducedMotionPreference } from "@/hooks/usePerformance";
import { projectPath } from "@/lib/projects";

const technologies = [
  { name: "React", detail: "INTERFACE", image: "react.svg", start: [-1.18, -0.65], spread: [-1.55, -1.05], end: [-0.5, -0.2], rotate: -12 },
  { name: "TypeScript", detail: "PRECISION", image: "typescript.svg", start: [0.65, -1.03], spread: [1.2, -1.3], end: [0.4, -0.3], rotate: 10 },
  { name: "Next.js", detail: "EXPERIENCE", image: "Nextjs.svg", start: [1.22, 0.08], spread: [1.6, 0.05], end: [0.6, 0.1], rotate: 12 },
  { name: "Flutter", detail: "MOBILE", image: "flutter.svg", start: [0.72, 1.02], spread: [1.05, 1.3], end: [0.2, 0.5], rotate: -8 },
  { name: "Firebase", detail: "CONNECTED", image: "firebase.svg", start: [-0.7, 1.05], spread: [-1.25, 1.15], end: [-0.3, 0.5], rotate: 8 },
  { name: "Python", detail: "INTELLIGENCE", image: "python.svg", start: [-1.25, 0.35], spread: [-1.65, 0.15], end: [-0.6, 0], rotate: -10 },
];

function TechnologyTile({ index, progress, reduced }: { index: number; progress: MotionValue<number>; reduced: boolean }) {
  const tech = technologies[index];
  const xValue = useTransform(progress, [0, 0.42, 0.78, 1], [tech.start[0], tech.spread[0], tech.end[0], tech.end[0]]);
  const yValue = useTransform(progress, [0, 0.42, 0.78, 1], [tech.start[1], tech.spread[1], tech.end[1], tech.end[1]]);
  const x = useTransform(xValue, value => `calc(var(--scene-unit) * ${value})`);
  const y = useTransform(yValue, value => `calc(var(--scene-unit) * ${value})`);
  const rotate = useTransform(progress, [0, 0.42, 0.8], [tech.rotate, -tech.rotate * 1.5, 0]);
  const scale = useTransform(progress, [0, 0.42, 0.76], [0.85, 1.1, 0.45]);
  const opacity = useTransform(progress, [0, 0.6, 0.78], [1, 1, 0]);
  return (
    <div className="story-tech-position">
      <motion.div className="story-tech-tile" style={reduced ? { opacity: 0 } : { x, y, rotate, scale, opacity }}>
        <span className="story-tech-icon"><Image src={`/assets/tech/${tech.image}`} alt="" width={32} height={32} /></span>
        <span className="story-tech-name">{tech.name}</span>
        <span className="story-tech-detail">{tech.detail}</span>
      </motion.div>
    </div>
  );
}

function AssemblyLayer({ index, progress, reduced }: { index: number; progress: MotionValue<number>; reduced: boolean }) {
  const y = useTransform(progress, [0, 0.28, 0.47, 0.7], [0, 0, (index - 1) * 68, 0]);
  const rotateX = useTransform(progress, [0.2, 0.42, 0.7], [0, 58, 0]);
  const rotateZ = useTransform(progress, [0.2, 0.42, 0.7], [0, -28, 0]);
  const opacity = useTransform(progress, [0, 0.23, 0.35, 0.57, 0.72], [0, 0, 0.8, 0.8, 0]);
  return (
    <motion.div className={`story-assembly-layer story-assembly-layer-${index}`} style={reduced ? { opacity: 0 } : { y, rotateX, rotateZ, opacity }}>
      <span className="story-layer-index">0{index + 1}</span>
      <span>{["INTERFACE", "LOGIC", "SECURITY"][index]}</span>
      <span className="story-layer-lines" />
    </motion.div>
  );
}

export default function HeroSection() {
  const { t, isRTL } = useApp();
  const targetRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start start", "end end"] });
  const [chapter, setChapter] = useState(0);
  const [productsReady, setProductsReady] = useState(false);
  const chapterRef = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", value => {
    const next = value < 0.28 ? 0 : value < 0.65 ? 1 : 2;
    if (chapterRef.current !== next) {
      chapterRef.current = next;
      setChapter(next);
      if (next > 0) setProductsReady(true);
    }
  });
  const activeChapter = reduced ? 0 : chapter;

  const introOpacity = useTransform(scrollYProgress, [0, 0.19, 0.31, 1], [1, 1, 0, 0]);
  const buildOpacity = useTransform(scrollYProgress, [0, 0.23, 0.34, 0.55, 0.68, 1], [0, 0, 1, 1, 0, 0]);
  const deliverOpacity = useTransform(scrollYProgress, [0, 0.6, 0.73, 1], [0, 0, 1, 1]);
  const introY = useTransform(scrollYProgress, [0, 0.32], [0, -55]);
  const buildY = useTransform(scrollYProgress, [0.23, 0.36, 0.57, 0.7], [45, 0, 0, -45]);
  const deliverY = useTransform(scrollYProgress, [0.6, 0.75], [45, 0]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.64], [1, 1, 0.35, 0]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.42, 0.68], [1, 0.65, 0.3]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const orbitScale = useTransform(scrollYProgress, [0, 0.45, 0.85], [1, 1.3, 0.7]);
  const productOpacity = useTransform(scrollYProgress, [0, 0.58, 0.75, 1], [0, 0, 1, 1]);
  const productScale = useTransform(scrollYProgress, [0.58, 0.8, 1], [0.65, 1, 1]);
  const productRotate = useTransform(scrollYProgress, [0.58, 0.8], [-12, -3]);
  const productY = useTransform(scrollYProgress, [0.58, 0.82], [70, 0]);
  const phoneY = useTransform(scrollYProgress, [0.65, 0.85], [80, 0]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.03, 1]);

  const chapterNames = isRTL ? ["الفكرة", "التكوين", "النتيجة"] : ["The idea", "The craft", "The result"];
  const goToChapter = (index: number) => {
    const target = targetRef.current;
    if (!target) return;
    const start = target.getBoundingClientRect().top + window.scrollY;
    const distance = Math.max(0, target.offsetHeight - window.innerHeight);
    window.scrollTo({ top: start + distance * [0, 0.43, 0.87][index], behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <>
      <div id="home" ref={targetRef} data-scroll-experience data-chapter={activeChapter} className={`scroll-hero ${reduced ? "scroll-hero-reduced" : ""}`}>
        <div className="story-pin">
          <div className="story-backdrop" aria-hidden="true" />
          <div className="story-fine-grid" aria-hidden="true" />
          <div className="story-layout container">
            <div className="story-copy">
              <motion.div data-story-phase="0" className="story-phase" inert={activeChapter !== 0} aria-hidden={activeChapter !== 0} style={reduced ? { opacity: 1 } : { opacity: introOpacity, y: introY }}>
                <div className="story-eyebrow"><span className="story-status-dot" />{t("availableForWork")}</div>
                <h1 className="story-title"><span className="story-greeting">{t("greeting")}</span><span>{t("name")}</span></h1>
                <p className="story-role">{t("role1")} <span>/</span> {isRTL ? "أمن سيبراني" : "Cybersecurity"}</p>
                <p className="story-description">{t("heroDescription")}</p>
                <div className="story-actions">
                  <a className="story-button" href="#projects">{t("viewMyWork")}<ArrowUpRight size={18} /></a>
                  <a className="story-text-link" href="#contact">{t("contactMe")}<ArrowUpRight size={16} /></a>
                </div>
              </motion.div>

              <motion.div data-story-phase="1" className="story-phase" inert={activeChapter !== 1} aria-hidden={activeChapter !== 1} style={reduced ? { opacity: 0 } : { opacity: buildOpacity, y: buildY }}>
                <div className="story-eyebrow"><span className="story-chapter-number">02 / 03</span>{isRTL ? "ما وراء التجربة" : "BEHIND THE EXPERIENCE"}</div>
                <h2 className="story-title">{isRTL ? <>كل جزء،<br /><em>له دوره.</em></> : <>Every layer.<br /><em>One vision.</em></>}</h2>
                <p className="story-description">{isRTL ? "من واجهة تحسّ بتفاصيلها، إلى منطق تعتمد عليه وأمان يحميه. تقنيات مختلفة تتكامل لتصنع تجربة واحدة." : "A considered interface. Reliable logic. Security at every layer. Different technologies, coming together as one seamless experience."}</p>
                <div className="story-capabilities"><span><Code2 size={16} />{isRTL ? "واجهات" : "Interface"}</span><span><Layers3 size={16} />{isRTL ? "أنظمة" : "Systems"}</span><span><ShieldCheck size={16} />{isRTL ? "أمان" : "Security"}</span></div>
                <a className="story-text-link" href="#skills">{t("myTechStack")}<ArrowUpRight size={16} /></a>
              </motion.div>

              <motion.div data-story-phase="2" className="story-phase" inert={activeChapter !== 2} aria-hidden={activeChapter !== 2} style={reduced ? { opacity: 0 } : { opacity: deliverOpacity, y: deliverY }}>
                <div className="story-eyebrow"><span className="story-chapter-number">03 / 03</span>{isRTL ? "من الفكرة إلى الواقع" : "FROM CONCEPT TO REALITY"}</div>
                <h2 className="story-title">{isRTL ? <>أفكار تتحوّل<br /><em>إلى تجارب.</em></> : <>Ideas become<br /><em>experiences.</em></>}</h2>
                <p className="story-description">{isRTL ? "مواقع وتطبيقات وألعاب. التفاصيل التي رأيتها تتجمّع هنا في مشاريع حقيقية، مصمّمة لتُستخدم." : "Websites, apps, and games. All those moving parts, brought together in real products. Designed to be used."}</p>
                <div className="story-actions"><a href="#projects" className="story-button">{t("featuredProjects")}<ArrowUpRight size={18} /></a><a href={projectPath("scanner-plus-x-website", isRTL)} className="story-text-link">{isRTL ? "تفاصيل المشروع" : "Project details"}<ArrowUpRight size={16} /></a></div>
              </motion.div>
            </div>

            <div className="story-stage" dir="ltr" aria-label={isRTL ? "تقنيات تتجمع لتكوّن مشاريعي" : "Technologies assembling into my projects"}>
              <div className="story-stage-light" aria-hidden="true" />
              <motion.div className="story-orbit" aria-hidden="true" style={reduced ? { opacity: 0 } : { rotate: orbitRotate, scale: orbitScale, opacity: portraitOpacity }}><span /><span /><span /></motion.div>
              <motion.div className="story-portrait" style={reduced ? { opacity: 0 } : { opacity: portraitOpacity, scale: portraitScale }} aria-hidden={activeChapter !== 0}>
                <div className="story-portrait-image"><Image src="/assets/My-pics/My-pic-rounded.png" alt="Mohamed Alromaihi" fill sizes="(max-width: 767px) 180px, 280px" priority className="object-cover object-top" /></div>
                <span className="story-portrait-tag">MSR <span>BAHRAIN</span></span>
              </motion.div>
              <div className="story-assembly" aria-hidden="true">{[0, 1, 2].map(index => <AssemblyLayer key={index} index={index} progress={scrollYProgress} reduced={reduced} />)}</div>
              <div className="story-technologies" aria-hidden="true">{technologies.map((tech, index) => <TechnologyTile key={tech.name} index={index} progress={scrollYProgress} reduced={reduced} />)}</div>
              <motion.div className="story-product" style={reduced ? { opacity: 1 } : { opacity: productOpacity, scale: productScale, rotateY: productRotate, y: productY }} aria-hidden={!reduced && activeChapter !== 2}>
                <div className="story-browser">
                  <div className="story-browser-bar"><span className="story-browser-dots"><i /><i /><i /></span><span>scanner-plusx.vercel.app</span><ArrowUpRight size={12} /></div>
                  <div className="story-browser-screen">{(productsReady || reduced) && <Image loading="lazy" src="/assets/PROJECTS/scanner-plusx-website-screenshot.png" alt={isRTL ? "مشروعي: موقع ScannerPlusX" : "My project: ScannerPlusX website"} fill sizes="(max-width: 767px) 85vw, 550px" className="object-cover object-top" />}</div>
                  <div className="story-browser-base" />
                </div>
                <motion.div className="story-phone" style={reduced ? undefined : { y: phoneY }}><div className="story-phone-island" />{(productsReady || reduced) && <Image loading="lazy" src="/assets/PROJECTS/BrickBreakerBall.png" alt={isRTL ? "مشروعي: لعبة Brick Breaker Ball" : "My project: Brick Breaker Ball"} fill sizes="(max-width: 767px) 90px, 130px" className="object-cover object-top" />}</motion.div>
                <span className="story-product-caption">WEB <span>+</span> MOBILE <span>+</span> IDEAS BROUGHT TO LIFE</span>
              </motion.div>
              <span className="story-stage-coordinate" aria-hidden="true">{reduced ? "03" : `0${activeChapter + 1}`} <span>/ 03</span></span>
            </div>
          </div>

          <div className="story-bottom container">
            <span className="story-scroll-hint"><ArrowDown size={14} />{isRTL ? "مرّر واكتشف" : "SCROLL TO DISCOVER"}</span>
            <nav className="story-chapters" aria-label={isRTL ? "مراحل القصة" : "Story chapters"}>
              {chapterNames.map((name, index) => <button type="button" key={name} onClick={() => goToChapter(index)} aria-current={activeChapter === index ? "step" : undefined}><span>0{index + 1}</span>{name}</button>)}
            </nav>
            <span className="story-location">{isRTL ? "البحرين، للعالم." : "BAHRAIN. BUILT FOR EVERYWHERE."}</span>
          </div>
          <motion.div className="story-progress" aria-hidden="true" style={reduced ? { scaleX: 1 } : { scaleX: lineScale }} />
        </div>
      </div>

      <div className="story-facts container">
        {[{ number: "11+", label: t("yearsExperience") }, { number: "22+", label: t("projectsCompleted") }, { number: "36+", label: t("technologies") }].map(stat => <div className="story-fact" key={stat.label}><strong className="theme-stat-number--green">{stat.number}</strong><span>{stat.label}</span></div>)}
        <div className="story-qr"><Image src="/assets/qrcode.png" alt={isRTL ? "رمز QR لمعرض أعمالي" : "Portfolio QR code"} width={80} height={80} /><span>{isRTL ? <>معرض أعمالي،<br />دائمًا معك.</> : <>My portfolio.<br />Take it with you.</>}</span></div>
      </div>
    </>
  );
}

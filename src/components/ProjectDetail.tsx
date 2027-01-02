import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, GitFork } from "lucide-react";
import { origin } from "@/directory";
import { projectOverviews } from "@/lib/project-overviews";
import { projectPath, projects, type Project } from "@/lib/projects";
import ProjectVideo from "./ProjectVideo";
import ThemeSwitch from "./ThemeSwitch";

const author = { "@type": "Person", "@id": `${origin}/#person` };
const titleFor = (project: Project, ar: boolean) => ar ? project.titleAr : project.title;
const descriptionFor = (project: Project, ar: boolean) => ar ? project.descriptionAr : project.description;
const absolute = (path: string) => new URL(path, origin).href;
const categoryAr = { "Web Apps": "تطبيق ويب", Mobile: "تطبيق جوال", API: "خدمة خلفية وتكامل" };
const categoryEn = { "Web Apps": "Web application", Mobile: "Mobile application", API: "Backend & integration" };

export function getProject(slug: string) {
    const project = projects.find(item => item.slug === slug);
    if (!project) notFound();
    return project;
}

export function projectMetadata(project: Project, ar: boolean): Metadata {
    const title = `${titleFor(project, ar)} | ${ar ? "محمد الرميحي" : "Mohamed Alromaihi"}`;
    const description = descriptionFor(project, ar);
    const url = absolute(projectPath(project.slug, ar));
    const preview = project.image?.endsWith(".svg") ? undefined : project.image;
    const images = preview ? [{ url: absolute(preview), alt: titleFor(project, ar) }] : undefined;
    return {
        title,
        description,
        alternates: {
            canonical: url,
            languages: {
                en: absolute(projectPath(project.slug)),
                ar: absolute(projectPath(project.slug, true)),
                "x-default": absolute(projectPath(project.slug)),
            },
        },
        openGraph: { type: "article", title, description, url, locale: ar ? "ar_BH" : "en_BH", alternateLocale: ar ? "en_BH" : "ar_BH", images },
        twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
    };
}

function ProjectSchema({ project, ar }: { project: Project; ar: boolean }) {
    const url = absolute(projectPath(project.slug, ar));
    const name = titleFor(project, ar);
    const description = descriptionFor(project, ar);
    const image = project.image && absolute(project.image);
    const video = project.video && image ? {
        "@type": "VideoObject",
        name: ar ? `فيديو ${name}` : `${name} trailer`,
        description,
        thumbnailUrl: image,
        contentUrl: absolute(project.video),
    } : undefined;
    const applicationType = project.game ? ["VideoGame", "MobileApplication"] : project.category === "Mobile" ? "MobileApplication" : project.category === "Web Apps" ? "WebApplication" : "SoftwareSourceCode";
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article", headline: name, description, url, image, video, author,
                inLanguage: ar ? "ar" : "en",
                mainEntityOfPage: url,
                about: {
                    "@type": applicationType, name, description, image,
                    url: project.liveUrl ?? url,
                    sameAs: project.githubUrl,
                    installUrl: project.playStoreUrl,
                    operatingSystem: project.category === "Mobile" ? "Android" : undefined,
                },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: ar ? "مشاريعي" : "Projects", item: absolute(ar ? "/ar#projects" : "/#projects") },
                    { "@type": "ListItem", position: 2, name, item: url },
                ],
            },
        ],
    };
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}

const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
const secondary = `${action} border-[var(--border-color)] hover:border-[var(--accent)]`;

export default function ProjectDetail({ project, ar }: { project: Project; ar: boolean }) {
    const title = titleFor(project, ar);
    const category = project.game ? (ar ? "لعبة أندرويد" : "Android game") : (ar ? categoryAr : categoryEn)[project.category];
    const gallery = [...new Set([project.video ? undefined : project.image, project.fullImage, ...(project.gallery ?? [])])].filter((image): image is string => Boolean(image));
    const [leadImage, ...additionalImages] = gallery;
    const galleryImages = project.video ? gallery : additionalImages;
    const related = (project.related ?? []).map(slug => projects.find(item => item.slug === slug)).filter((item): item is Project => Boolean(item));
    const overview = projectOverviews[project.slug]?.[ar ? 1 : 0];

    return (
        <main className="relative mx-auto min-h-screen max-w-6xl px-5 pb-16 pt-6 sm:px-8 sm:pt-10">
            <ProjectSchema project={project} ar={ar} />
            <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] pb-5" aria-label={ar ? "تنقّل المشروع" : "Project navigation"}>
                <Link className="inline-flex min-h-11 items-center gap-2 font-medium text-[var(--accent)]" href={ar ? "/ar#projects" : "/#projects"}>
                    <ChevronRight className="size-4 ltr:rotate-180" aria-hidden="true" />
                    {ar ? "كل المشاريع" : "All projects"}
                </Link>
                <div className="flex items-center gap-3">
                    <Link className={secondary} href={projectPath(project.slug, !ar)} lang={ar ? "en" : "ar"}>{ar ? "English" : "العربية"}</Link>
                    <ThemeSwitch />
                </div>
            </nav>

            <article>
                <header className="max-w-4xl py-10 sm:py-14">
                    <p className="mb-3 text-sm font-semibold text-[var(--accent)]">{category}</p>
                    <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
                    <p className="max-w-3xl text-lg leading-relaxed text-[var(--foreground-muted)] sm:text-xl">{descriptionFor(project, ar)}</p>
                    {(project.liveUrl || project.playStoreUrl || project.githubUrl) && (
                        <div className="mt-6 flex flex-wrap gap-3">
                            {project.liveUrl && (
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${action} border-transparent bg-gradient-to-r from-[var(--primary-end)] to-[var(--primary-start)] text-white`}>
                                    {ar ? "شاهد المشروع مباشرة" : "Watch it live"}
                                    <ArrowUpRight className="size-4" aria-hidden="true" />
                                </a>
                            )}
                            {project.playStoreUrl && (
                                <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
                                    <Image src="/assets/tech/google-play.svg" width={18} height={18} alt="" />
                                    Google Play
                                </a>
                            )}
                            {project.githubUrl && (
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
                                    <GitFork className="size-4" aria-hidden="true" />
                                    {ar ? "الكود على GitHub" : "Source on GitHub"}
                                </a>
                            )}
                        </div>
                    )}
                    {project.playStoreComingSoon && <p className="mt-5 text-sm font-semibold text-[var(--accent)]">{ar ? "قريبًا على Google Play" : "Coming soon to Google Play"}</p>}
                </header>

                {project.video && (
                    <figure className="overflow-hidden rounded-2xl border border-[var(--border-color)]">
                        <ProjectVideo src={project.video} poster={project.image} label={ar ? `فيديو ${title}` : `${title} trailer`} />
                    </figure>
                )}
                {!project.video && leadImage && (
                    <ProjectImage src={leadImage} title={title} ar={ar} lead />
                )}

                <div className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,2fr)_minmax(14rem,1fr)]">
                    <section aria-labelledby="project-overview">
                        <h2 id="project-overview" className="mb-4 text-2xl font-bold">{ar ? "عن المشروع" : "About the project"}</h2>
                        <p className="text-lg leading-loose text-[var(--foreground-muted)]">{overview}</p>
                    </section>
                    <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--background-card)] p-5" aria-labelledby="project-technologies">
                        <h2 id="project-technologies" className="mb-4 text-lg font-bold">{ar ? "التقنيات والمنصات" : "Technologies and platforms"}</h2>
                        <ul className="flex flex-wrap gap-2">
                            {project.tags.map(tag => <li key={tag} className="theme-accent-label rounded-full bg-[var(--accent)]/10 px-3 py-1 text-sm" dir="auto">{tag}</li>)}
                        </ul>
                    </section>
                </div>

                {galleryImages.length > 0 && (
                    <section aria-labelledby="project-gallery" className="pb-10">
                        <h2 id="project-gallery" className="mb-5 text-2xl font-bold">{ar ? "صور المشروع" : "Project gallery"}</h2>
                        <div className="grid items-start gap-5 sm:grid-cols-2">
                            {galleryImages.map(src => <ProjectImage key={src} src={src} title={title} ar={ar} />)}
                        </div>
                    </section>
                )}

                {related.length > 0 && (
                    <section aria-labelledby="related-projects" className="border-t border-[var(--border-color)] pt-8">
                        <h2 id="related-projects" className="mb-4 text-2xl font-bold">{ar ? "مشاريع مرتبطة" : "Related projects"}</h2>
                        <ul className="flex flex-wrap gap-3">
                            {related.map(item => (
                                <li key={item.slug}><Link href={projectPath(item.slug, ar)} className={secondary}>{titleFor(item, ar)} <ArrowUpRight className="size-4" aria-hidden="true" /></Link></li>
                            ))}
                        </ul>
                    </section>
                )}
            </article>
        </main>
    );
}

function ProjectImage({ src, title, ar, lead }: { src: string; title: string; ar: boolean; lead?: boolean }) {
    const decorative = /\.(gif|svg)$/.test(src);
    return (
        <figure className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--background-card)]">
            <a href={src} target="_blank" rel="noopener noreferrer" className="flex justify-center focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]" aria-label={ar ? `عرض صورة ${title} بحجمها الكامل` : `Open full-size image of ${title}`}>
                <Image src={src} width={1440} height={900} sizes={lead ? "(max-width: 1152px) 100vw, 1088px" : "(max-width: 640px) 100vw, 540px"} preload={lead} unoptimized={decorative} alt={ar ? `صورة من مشروع ${title}` : `${title} project image`} className="h-auto max-h-[42rem] w-full object-contain" />
            </a>
        </figure>
    );
}

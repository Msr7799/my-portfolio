import type { MetadataRoute } from "next";
import { entries, origin } from "@/directory";
import { projects, projectPath } from "@/lib/projects";

type Route = MetadataRoute.Sitemap[number];

function localizedRoutes(en: string, ar: string): Route[] {
    const languages = { en: origin + en, ar: origin + ar, "x-default": origin + en };
    return [languages.en, languages.ar].map(url => ({ url, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...localizedRoutes("/", "/ar"),
        ...entries.flatMap(([slug]) => localizedRoutes(`/${slug}`, `/ar/${slug}`)),
        ...localizedRoutes("/privacy", "/ar/privacy"),
        ...projects.flatMap(project => {
            const images = [...new Set([project.image, project.fullImage, ...(project.gallery ?? [])])]
                .flatMap(src => src ? [origin + src] : []);
            return localizedRoutes(projectPath(project.slug), projectPath(project.slug, true)).map((route, index) => ({
                ...route,
                images: images.length ? images : undefined,
                videos: project.video && project.image ? [{
                    title: index ? `فيديو ${project.titleAr}` : `${project.title} trailer`,
                    description: index ? project.descriptionAr : project.description,
                    thumbnail_loc: origin + project.image,
                    content_loc: origin + project.video,
                }] : undefined,
            }));
        }),
    ];
}

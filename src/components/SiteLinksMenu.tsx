"use client";

import { NavigationMenu } from "@animate-ui/react/primitives/radix-ui";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { projectPath, projects } from "@/lib/projects";

const siteGroups = [
  {
    title: "Featured websites",
    titleAr: "مواقع مميزة",
    slugs: ["mahjong-tide-website", "quran-website", "scanner-plus-x-website", "brick-breaker-ball-website", "cinema-player", "marbella-tan", "dalily-bahrain", "all-weather"],
  },
  {
    title: "Tools & learning",
    titleAr: "أدوات وتعلّم",
    slugs: ["world-map-3d", "scientific-calculator", "world-clock", "dream-interpretation", "ai-resume-builder", "guess-the-word"],
  },
  {
    title: "More projects",
    titleAr: "مشاريع أخرى",
    slugs: ["amwaj-resorts", "collactions", "law-office", "pms-lite", "media-detector-pro", "chat-ui", "brick-breaker-mcp"],
  },
].map(group => ({
  ...group,
  sites: group.slugs.flatMap(slug => {
    const project = projects.find(item => item.slug === slug);
    return project ? [project] : [];
  }),
}));

function SiteLabel({ site, isRTL }: { site: (typeof projects)[number]; isRTL: boolean }) {
  return (
    <>
      <span className="min-w-0 break-words">{isRTL ? site.titleAr : site.title}</span>
      <ChevronRight className="size-3.5 shrink-0 opacity-60 rtl:rotate-180" aria-hidden="true" />
    </>
  );
}

export function DesktopSiteLinksMenu({ isRTL }: { isRTL: boolean }) {
  return (
    <NavigationMenu.Root className="relative" delayDuration={150}>
      <NavigationMenu.List className="flex items-center">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="group flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[var(--foreground-muted)] transition-colors hover:bg-[var(--background-glass)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] data-[state=open]:bg-[var(--background-glass)] data-[state=open]:text-[var(--foreground)]">
            {isRTL ? "مواقعي" : "My sites"}
            <ChevronDown className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="w-[min(760px,calc(100vw-2rem))] max-h-[calc(100dvh-7rem)] overflow-y-auto p-5 sm:p-6">
            <div className="grid grid-cols-3 gap-5">
              {siteGroups.map((group) => (
                <div key={group.title} className="min-w-0">
                  <h2 className="mb-3 px-2 text-xs font-bold uppercase tracking-wide text-[var(--accent)]">
                    {isRTL ? group.titleAr : group.title}
                  </h2>
                  <ul className="space-y-1">
                    {group.sites.map((site) => (
                      <li key={site.slug}>
                        <NavigationMenu.Link
                          asChild
                          className="flex min-h-10 items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium leading-snug text-[var(--foreground)] transition-colors hover:bg-[var(--background-glass)] focus-visible:bg-[var(--background-glass)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                        >
                          <Link href={projectPath(site.slug, isRTL)} prefetch={false}><SiteLabel site={site} isRTL={isRTL} /></Link>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Viewport className="absolute end-0 top-full z-50 mt-3 h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--background)] shadow-2xl shadow-black/35" />
    </NavigationMenu.Root>
  );
}

export function MobileSiteLinksMenu({ isRTL, onNavigate }: { isRTL: boolean; onNavigate: () => void }) {
  return (
    <details className="group rounded-lg border border-[var(--border-color)] bg-[var(--background-glass)]">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 font-medium text-[var(--foreground)] marker:hidden focus-visible:outline-2 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
        {isRTL ? "مواقعي" : "My sites"}
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="max-h-[50dvh] space-y-5 overflow-y-auto border-t border-[var(--border-color)] px-3 py-4">
        {siteGroups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-2 px-2 text-xs font-bold uppercase tracking-wide text-[var(--accent)]">
              {isRTL ? group.titleAr : group.title}
            </h2>
            <ul className="grid gap-1 sm:grid-cols-2">
              {group.sites.map((site) => (
                <li key={site.slug}>
                  <Link
                    href={projectPath(site.slug, isRTL)}
                    prefetch={false}
                    onClick={onNavigate}
                    className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--background-secondary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  >
                    <SiteLabel site={site} isRTL={isRTL} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

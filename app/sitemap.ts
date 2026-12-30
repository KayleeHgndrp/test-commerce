import type { MetadataRoute } from "next";
import { allPosts, getTranslations, hasPosts, postPath } from "@/lib/blog";
import { indexedLocales, isIndexedLocale, type Locale } from "@/lib/i18n/locales";
import { allDefinitions } from "@/lib/i18n/messages";
import { hreflang, noindexTestPaths } from "@/lib/seo";
import { site } from "@/lib/site";

// Only pages Google may index are listed: the languages in indexedLocales, without the
// legal and contact pages and the mental health screeners (see lib/seo.ts).

type Page = [path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly", updated?: string];

// Date the visible content of the test pages and the about page last really changed (in every
// indexed language). Only move it when the text on those pages changes, so Google can trust the
// lastmod value. A test that gets its own update (Wednesday routine) goes in testUpdated.
const testsUpdated = "2026-12-03";
const testUpdated: Record<string, string> = {
  archetype: "2026-12-23",
  "big-five": "2026-12-23",
  hsp: "2026-12-09",
  overthinking: "2026-12-09",
  personality: "2026-12-09",
  strengths: "2026-12-16",
  "character-strengths": "2026-12-16",
  codependency: "2026-12-23",
  chronotype: "2026-12-30",
  eq: "2026-12-30",
};

const pages: Page[] = [
  ["", 1, "weekly"],
  ...allDefinitions
    .filter((def) => !noindexTestPaths.includes(`/${def.slug}`))
    .map((def) => [`/${def.slug}`, 0.8, "monthly", testUpdated[def.slug] ?? testsUpdated] satisfies Page),
  ["/about", 0.5, "monthly", testsUpdated],
  ["/partners", 0.4, "monthly"],
];

// Blog index pages for indexed languages with posts, and every indexable post with its translations.
function blogEntries(): MetadataRoute.Sitemap {
  const withPosts = indexedLocales.filter(hasPosts);
  const index = withPosts.map((locale) => ({
    url: `${site.url}/${locale}/blog`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
    alternates: { languages: hreflang((l) => `${site.url}/${l}/blog`, withPosts) },
  }));
  const posts = allPosts()
    .filter((post) => !post.noindex && !post.canonical && isIndexedLocale(post.locale))
    .map((post) => {
      const translations = getTranslations(post);
      const languages = hreflang(
        (l) => `${site.url}${postPath(translations.find((p) => p.locale === l)!)}`,
        translations.map((p) => p.locale as Locale),
      );
      return {
        url: `${site.url}${postPath(post)}`,
        lastModified: post.updated ?? post.date,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: languages ? { languages } : undefined,
      };
    });
  return [...index, ...posts];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pageEntries(), ...blogEntries()];
}

function pageEntries(): MetadataRoute.Sitemap {
  return pages.flatMap(([path, priority, changeFrequency, updated]) =>
    indexedLocales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      ...(updated ? { lastModified: updated } : {}),
      changeFrequency,
      priority,
      alternates: { languages: hreflang((l) => `${site.url}/${l}${path}`) },
    })),
  );
}

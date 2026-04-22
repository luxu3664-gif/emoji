import type { Metadata } from "next";

import { defaultLocale, locales, type Locale } from "@/src/lib/i18n";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://emoji-atlas.vercel.app").replace(
  /\/$/,
  "",
);

export const SITE_NAME = "Emoji Atlas";

export function absoluteUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

function withLocale(locale: Locale, suffix = "") {
  const normalized = suffix === "/" ? "" : suffix;
  const prefixed = normalized.startsWith("/") ? normalized : `/${normalized}`;
  return `/${locale}${prefixed === "/" ? "" : prefixed}`;
}

function buildAlternates(pathSuffix = "") {
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, absoluteUrl(withLocale(locale, pathSuffix))]),
  );

  return {
    canonical: absoluteUrl(withLocale(defaultLocale, pathSuffix)),
    languages: {
      ...languages,
      "x-default": absoluteUrl(withLocale(defaultLocale, pathSuffix)),
    },
  };
}

type PageMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  pathSuffix?: string;
};

export function createPageMetadata({
  locale,
  title,
  description,
  pathSuffix = "",
}: PageMetadataInput): Metadata {
  const localizedPath = withLocale(locale, pathSuffix);
  const pageUrl = absoluteUrl(localizedPath);

  return {
    title,
    description,
    alternates: {
      ...buildAlternates(pathSuffix),
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: SITE_NAME,
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

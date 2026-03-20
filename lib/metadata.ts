import type { Metadata } from "next";

const BASE_URL = "https://psyite.dev";
const SITE_NAME = "psyite.dev";
const DEFAULT_TITLE = "psyite.dev — Senior Freelance Engineering Studio";
const DEFAULT_DESCRIPTION =
  "Senior freelance engineering studio specializing in modern web development, systems design, and technical consulting.";

export function createMetadata(options: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const { title, description = DEFAULT_DESCRIPTION, path = "" } = options;

  const url = `${BASE_URL}${path}`;

  return {
    title: title ?? DEFAULT_TITLE,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: title ?? DEFAULT_TITLE,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? DEFAULT_TITLE,
      description,
    },
  };
}

/** Root layout metadata with title template */
export const rootMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    template: "%s | psyite.dev",
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    title: {
      template: "%s | psyite.dev",
      default: DEFAULT_TITLE,
    },
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const BASE_URL = "https://psyite.dev";
const SITE_NAME = "psyite.dev";

interface OrganizationSchema {
  name?: string;
  description?: string;
  url?: string;
}

interface WebSiteSchema {
  name?: string;
  description?: string;
  url?: string;
}

interface ServiceSchema {
  name: string;
  description: string;
  provider?: string;
  url?: string;
}

export function organizationJsonLd(options: OrganizationSchema = {}): string {
  const {
    name = SITE_NAME,
    description = "Senior freelance engineering studio specializing in modern web development, systems design, and technical consulting.",
    url = BASE_URL,
  } = options;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    description,
    url,
    logo: `${url}/logo.png`,
    sameAs: [],
  });
}

export function webSiteJsonLd(options: WebSiteSchema = {}): string {
  const {
    name = SITE_NAME,
    description = "Senior freelance engineering studio",
    url = BASE_URL,
  } = options;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    description,
    url,
    publisher: {
      "@type": "Organization",
      name,
      url,
    },
  });
}

export function serviceJsonLd(options: ServiceSchema): string {
  const { name, description, provider = SITE_NAME, url = BASE_URL } = options;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: provider,
      url,
    },
    url,
  });
}

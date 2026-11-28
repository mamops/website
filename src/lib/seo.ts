import type { Metadata } from "next";

export const SITE_URL = "https://mamops.com";
export const SITE_NAME = "Mamops";

export const defaultTitle = "Mamops — Custom software for distributors and manufacturers";

export const defaultDescription =
  "Mamops builds order and product-data automation for distributors and manufacturers — custom software that maps real handoffs, fixes the data spine, and automates repetitive work. Based in Ljubljana and Skopje.";

export const ogImageAlt =
  "Mamops — Build. Improve. Innovate. Next era software for distributors and manufacturers.";

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1024,
  height: 409,
  alt: ogImageAlt,
  type: "image/jpeg",
} as const;

export const keywords = [
  "Mamops",
  "custom software",
  "software development company",
  "B2B software",
  "distributor automation",
  "manufacturer software",
  "order automation",
  "product data management",
  "ERP integration",
  "order intake automation",
  "catalog automation",
  "wholesale software",
  "Ljubljana",
  "Skopje",
  "Slovenia",
  "North Macedonia",
];

export const sameAs = ["https://www.linkedin.com/company/mamops"];

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}

const defaultRobots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

function sharedSocial(title: string, description: string, canonical: string) {
  const images = [
    {
      url: OG_IMAGE.url,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      alt: OG_IMAGE.alt,
      type: OG_IMAGE.type,
    },
  ];

  return {
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website" as const,
      locale: "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function rootMetadata(): Metadata {
  const canonical = absoluteUrl("/");

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: `%s · ${SITE_NAME}`,
    },
    description: defaultDescription,
    keywords,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "technology",
    alternates: {
      canonical,
    },
    robots: defaultRobots,
    ...sharedSocial(defaultTitle, defaultDescription, canonical),
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [
        { url: "/apple-icon.svg", type: "image/svg+xml", sizes: "180x180" },
      ],
      shortcut: "/icon.svg",
    },
  };
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(path);
  const fullTitle = `${title} · ${SITE_NAME}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: true } : defaultRobots,
    ...sharedSocial(fullTitle, description, canonical),
  };
}
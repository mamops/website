import { CONTACT_EMAIL } from "@/lib/contact";
import {
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  defaultDescription,
  sameAs,
} from "@/lib/seo";

const logoUrl = new URL("/apple-icon.svg", SITE_URL).toString();
const imageUrl = new URL(OG_IMAGE.url, SITE_URL).toString();

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: logoUrl,
  image: imageUrl,
  description: defaultDescription,
  email: CONTACT_EMAIL,
  sameAs,
  areaServed: ["SI", "MK", "EU"],
  knowsAbout: [
    "Custom software development",
    "Order automation",
    "Product data management",
    "Distributor operations",
    "Manufacturer operations",
  ],
};

const webSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: defaultDescription,
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  inLanguage: "en",
};

export function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSite) }}
      />
    </>
  );
}
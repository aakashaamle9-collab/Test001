import { Helmet } from "react-helmet-async";
import { SITE_DOMAIN } from "@/lib/whatsapp";

export type JsonLdObject = Record<string, unknown>;

type SeoHeadProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "product";
  jsonLd?: JsonLdObject | JsonLdObject[];
};

export const BUSINESS_INFO = {
  name: "Rachnakar Design Studio",
  url: SITE_DOMAIN,
  telephone: "+91 9284400646",
  email: "rachnakardesignstudio1020@gmail.com",
  logo: `${SITE_DOMAIN}/images/logo.webp`,
  ogImage: `${SITE_DOMAIN}/og-image.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "S.R. 130/1/2 Ram Indu Park Lane, 3, Baner Rd",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411045",
    addressCountry: "IN",
  },
  serviceAreas: ["Baner", "Aundh", "Balewadi", "Wakad", "Pune"],
};

export function buildLocalBusinessSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_DOMAIN}/#localbusiness`,
        name: BUSINESS_INFO.name,
        description:
          "CNC woodwork, 3D wood carving, HDHMR jali screens, carved doors, mandir backdrops, and custom home interiors in Baner, Pune.",
        url: BUSINESS_INFO.url,
        telephone: BUSINESS_INFO.telephone,
        email: BUSINESS_INFO.email,
        logo: BUSINESS_INFO.logo,
        image: BUSINESS_INFO.ogImage,
        priceRange: "₹₹",
        address: BUSINESS_INFO.address,
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.559,
          longitude: 73.7868,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "19:30",
          },
        ],
        areaServed: [
          ...BUSINESS_INFO.serviceAreas.map((area) => ({
            "@type": "City",
            name: area === "Pune" ? "Pune, Maharashtra" : `${area}, Pune`,
          })),
          {
            "@type": "Country",
            name: "India",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Data Protection Officer / Grievance Officer",
          name: "Aakash Aamle",
          telephone: "+91-77189-95120",
          email: "rachnakardesignstudio1020@gmail.com",
          areaServed: "IN",
        },
        sameAs: [
          "https://maps.app.goo.gl/q5kvVPjgLhG2XpzU7?g_st=ac",
          "https://wa.me/919284400646",
        ],
      },
      {
        "@type": "Person",
        "@id": "https://rachnakardesignstudio.com/privacy#aakash-aamle",
        name: "Aakash Aamle",
        alternateName: "Aakash Ashok Aamle",
        jobTitle: "Data Protection Officer & Grievance Officer",
        worksFor: {
          "@type": "Organization",
          "@id": `${SITE_DOMAIN}/#localbusiness`,
          name: "Rachnakar Design Studio",
        },
        url: "https://rachnakardesignstudio.com/privacy",
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_DOMAIN}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildCategoryServiceSchema(opts: {
  name: string;
  description: string;
  path: string;
  image: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${opts.name} — CNC Woodwork in Pune`,
    description: opts.description,
    url: `${SITE_DOMAIN}${opts.path}`,
    image: `${SITE_DOMAIN}${opts.image}`,
    serviceType: opts.name,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_DOMAIN}/#localbusiness`,
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.telephone,
      address: BUSINESS_INFO.address,
    },
    areaServed: BUSINESS_INFO.serviceAreas.map((area) => ({
      "@type": "City",
      name: area === "Pune" ? "Pune, Maharashtra" : `${area}, Pune`,
    })),
  };
}

export function SeoHead({
  title,
  description,
  path,
  image,
  imageAlt = "Rachnakar Design Studio — CNC Woodwork & Home Interiors in Baner, Pune",
  type = "website",
  jsonLd,
}: SeoHeadProps) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_DOMAIN}${normalizedPath}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_DOMAIN}${image}`
    : BUSINESS_INFO.ogImage;

  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content={BUSINESS_INFO.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

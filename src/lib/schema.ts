import { businessConfig } from "@/config/business";
import { services } from "@/content/services";
import { pageUrl, type PageInfo } from "./metadata";

/**
 * Structured data for search engines. It states only facts the business has
 * supplied: no opening hours, prices, ratings or service area.
 */
const home = pageUrl("/");
const organizationId = `${home}#organization`;
const websiteId = `${home}#website`;

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: businessConfig.brandName,
      url: home,
      logo: {
        "@type": "ImageObject",
        url: `${home}icon-512.png`,
        width: 512,
        height: 512,
      },
      telephone: businessConfig.phoneTel,
      description:
        "Independent assistance service offering general guidance with online shopping navigation and common technical questions.",
      address: {
        "@type": "PostalAddress",
        streetAddress: businessConfig.address.street,
        addressLocality: businessConfig.address.city,
        addressRegion: businessConfig.address.state,
        postalCode: businessConfig.address.zip,
        addressCountry: "US",
      },
      parentOrganization: {
        "@type": "Organization",
        name: businessConfig.parentCompany,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: businessConfig.brandName,
      url: home,
      inLanguage: "en-US",
      publisher: { "@id": organizationId },
    },
  ],
};

export function pageSchema(page: PageInfo) {
  const url = pageUrl(page.path);
  const isHome = page.path === "/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": page.schemaType ?? "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: "en-US",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        ...(!isHome && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      },
      ...(isHome
        ? []
        : [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: home },
                { "@type": "ListItem", position: 2, name: page.crumb, item: url },
              ],
            },
          ]),
    ],
  };
}

export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Online shopping assistance services",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      "@id": `${pageUrl("/services")}#${service.id}`,
      url: `${pageUrl("/services")}#${service.id}`,
      name: service.title,
      description: service.summary,
      provider: { "@id": organizationId },
    },
  })),
};

import Script from "next/script";
import { BreadcrumbItem } from "./Breadcrumbs";

export default function BreadcrumbSchema({
  items,
}: {
  items: BreadcrumbItem[];
}) {
  const itemList = items
    .filter((item) => item.href)
    .map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${process.env.NEXT_PUBLIC_SITE_URL}${item.href}`,
    }));

  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: itemList,
        }),
      }}
    />
  );
}

import { MetadataRoute } from "next";
import { getAllPostIds, getTotalPages } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL!;

  const postIds = await getAllPostIds();
  const totalPages = getTotalPages();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
    },
  ];

  const paginatedRoutes = Array.from(
    { length: totalPages },
    (_, i) => ({
      url:
        i === 0
          ? `${baseUrl}/blog`
          : `${baseUrl}/blog/page/${i + 1}`,
      lastModified: new Date(),
    })
  );

  const postRoutes = postIds.map((id) => ({
    url: `${baseUrl}/blog/${id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...paginatedRoutes, ...postRoutes];
}

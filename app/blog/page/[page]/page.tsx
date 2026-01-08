import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPaginatedPosts, getTotalPages } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import Pagination from "@/components/Pagination";

export const dynamicParams = false;

/* --------------------------------
   Generate all paginated routes
--------------------------------- */
export async function generateStaticParams() {
  const totalPages = getTotalPages();

  return Array.from({ length: totalPages }, (_, i) => ({
    page: (i + 1).toString(),
  }));
}

/* --------------------------------
   SEO Metadata
--------------------------------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;

  return {
    title: `Blog – Page ${page}`,
    description: `Browse blog articles – page ${page}`,
    alternates: {
      canonical: page === "1" ? "/blog" : `/blog/page/${page}`,
    },
  };
}

/* --------------------------------
   Page Component
--------------------------------- */
export default async function BlogPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNumber = Number(page);
  const totalPages = getTotalPages();

  if (isNaN(pageNumber) || pageNumber < 1 || pageNumber > totalPages) {
    notFound();
  }

  const posts = await getPaginatedPosts(pageNumber);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">
        Blog – Page {pageNumber}
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <Pagination
        currentPage={pageNumber}
        totalPages={totalPages}
      />
    </section>
  );
}

import { getPaginatedPosts, getTotalPages } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import Pagination from "@/components/Pagination";

export const metadata = {
  title: "Blog",
  description: "SEO-optimized blog articles",
};

export default async function BlogPage() {
  const posts = await getPaginatedPosts(1);
  const totalPages = getTotalPages();

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <Pagination currentPage={1} totalPages={totalPages} />
    </section>
  );
}

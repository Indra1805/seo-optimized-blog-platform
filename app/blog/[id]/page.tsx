import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { getAllPostIds, getPostById } from "@/lib/posts";

export const dynamicParams = false;

export async function generateStaticParams() {
  const ids = await getAllPostIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.body.slice(0, 150),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: `Post ${id}` },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <BreadcrumbSchema items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-6 text-lg text-gray-700">{post.body}</p>
    </article>
  );
}

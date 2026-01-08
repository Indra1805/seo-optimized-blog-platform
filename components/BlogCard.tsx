"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BlogPost } from "@/lib/posts";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border bg-white p-6"
    >
      <Link href={`/blog/${post.id}`}>
        <h2 className="text-lg font-semibold line-clamp-2">
          {post.title}
        </h2>

        <p className="mt-3 text-sm text-gray-600 line-clamp-3">
          {post.body}
        </p>

        <span className="mt-4 inline-block text-sm font-medium text-blue-600">
          Read more →
        </span>
      </Link>
    </motion.article>
  );
}

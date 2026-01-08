"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main>
      {/* ---------------- Hero Section ---------------- */}
      <section className="bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 py-24 grid gap-16 lg:grid-cols-2 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block mb-4 rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
              SEO • Performance • Next.js
            </span>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight">
              A Modern,
              <span className="text-blue-600"> SEO-Optimized </span>
              Blog Platform
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Built with Next.js App Router, Static Site Generation, and Tailwind
              CSS to deliver blazing-fast performance and excellent search
              visibility.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <PrimaryCTA href="/blog">Explore Articles</PrimaryCTA>
              <SecondaryCTA href="/blog">View Latest Posts</SecondaryCTA>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl border bg-white shadow-sm flex items-center justify-center">
              <div className="text-center px-6">
                <p className="text-sm text-gray-500 mb-2">Performance Score</p>
                <p className="text-5xl font-bold text-green-600">95+</p>
                <p className="mt-2 text-sm text-gray-500">
                  Lighthouse SEO & Performance
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ---------------- Features Section ---------------- */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Built Like a Real Production System
            </h2>
            <p className="mt-4 text-gray-600">
              Every architectural choice is optimized for scalability, SEO, and
              performance — the same way it’s done in real companies.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Feature
              title="Static Site Generation"
              description="All blog pages are pre-rendered at build time for instant loads and better SEO."
            />
            <Feature
              title="SEO-First Architecture"
              description="Metadata, canonical URLs, and Open Graph tags generated per page."
            />
            <Feature
              title="Performance Optimized"
              description="Optimized images, minimal JS, and excellent Core Web Vitals."
            />
            <Feature
              title="Modern UI"
              description="Clean, responsive, mobile-first design built with Tailwind CSS."
            />
            <Feature
              title="Scalable Routing"
              description="Dynamic routes with pagination designed for growth."
            />
            <Feature
              title="Interview-Ready"
              description="Every decision is explainable and aligned with real-world standards."
            />
          </div>
        </div>
      </section>

      {/* ---------------- CTA Section ---------------- */}
      <section className="border-t bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Start Reading High-Quality Articles
            </h2>
            <p className="mt-4 text-gray-600 max-w-xl mx-auto">
              Explore posts focused on frontend engineering, performance,
              architecture, and SEO best practices.
            </p>

            <div className="mt-8">
              <PrimaryCTA href="/blog">Go to Blog</PrimaryCTA>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

/* ---------------- Reusable Components ---------------- */

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border p-6 bg-white hover:shadow-sm transition"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </motion.div>
  );
}

function PrimaryCTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
    >
      {children}
    </Link>
  );
}

function SecondaryCTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-lg border px-6 py-3 font-medium hover:bg-gray-50 transition"
    >
      {children}
    </Link>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Branding */}
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} SEO Blog Platform. All rights reserved.
        </p>

        {/* Navigation */}
        <nav className="flex gap-6 text-sm">
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-900 transition"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="text-gray-600 hover:text-gray-900 transition"
          >
            Blog
          </Link>
        </nav>
      </div>
    </footer>
  );
}

import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({
  currentPage,
  totalPages,
}: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav
      className="mt-12 flex justify-center gap-2"
      aria-label="Pagination"
    >
      {currentPage > 1 && (
        <PageLink
          href={currentPage === 2 ? "/blog" : `/blog/page/${currentPage - 1}`}
        >
          ← Prev
        </PageLink>
      )}

      {Array.from({ length: totalPages }, (_, i) => {
        const page = i + 1;
        const href = page === 1 ? "/blog" : `/blog/page/${page}`;

        return (
          <PageLink
            key={page}
            href={href}
            active={page === currentPage}
          >
            {page}
          </PageLink>
        );
      })}

      {currentPage < totalPages && (
        <PageLink href={`/blog/page/${currentPage + 1}`}>
          Next →
        </PageLink>
      )}
    </nav>
  );
}

function PageLink({
  href,
  children,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded border text-sm ${
        active
          ? "bg-blue-600 text-white border-blue-600"
          : "hover:bg-gray-100"
      }`}
    >
      {children}
    </Link>
  );
}

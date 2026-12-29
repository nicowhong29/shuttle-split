import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface PaginationProps {
  activePage: number;
  totalPages: number;
  sort: string;
  venue: string;
}

type PageItem = number | "ellipsis";

function getVisiblePages(activePage: number, totalPages: number): PageItem[] {
  if (totalPages <= 4) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (activePage <= 3) {
    return [1, 2, 3, "ellipsis", totalPages];
  }

  if (activePage >= totalPages - 2) {
    return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "ellipsis",
    activePage - 1,
    activePage,
    activePage + 1,
    "ellipsis",
    totalPages,
  ];
}

export default function Pagination({
  activePage,
  totalPages,
  sort,
  venue,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pageHref = (page: number) => {
    const params = new URLSearchParams({ page: String(page) });
    if (sort !== "recent") {
      params.set("sort", sort);
    }
    if (venue !== "default") {
      params.set("venue", venue);
    }
    return `/dashboard?${params.toString()}`;
  };
  const visiblePages = getVisiblePages(activePage, totalPages);

  return (
    <nav aria-label="Session pages" className="flex items-center">
      <div className="flex items-center gap-2">
        {activePage === 1 ? (
          <button
            aria-label="Previous page"
            className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded border border-gray-300 bg-white opacity-50"
            disabled
          >
            <ChevronLeft />
          </button>
        ) : (
          <Link
            aria-label="Previous page"
            className="flex h-10 w-10 items-center justify-center rounded border border-gray-300 bg-white"
            href={pageHref(activePage - 1)}
          >
            <ChevronLeft />
          </Link>
        )}

        {visiblePages.map((page, index) =>
          page === "ellipsis" ? (
            <span aria-hidden="true" className="px-1" key={`ellipsis-${index}`}>
              ...
            </span>
          ) : (
            <Link
              aria-current={page === activePage ? "page" : undefined}
              className={`flex h-10 w-10 items-center justify-center rounded border border-gray-300 ${
                page === activePage ? "bg-primary-dark text-white" : "bg-white"
              }`}
              href={pageHref(page)}
              key={page}
            >
              {page}
            </Link>
          ),
        )}

        {activePage === totalPages ? (
          <button
            aria-label="Next page"
            className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded border border-gray-300 bg-white opacity-50"
            disabled
          >
            <ChevronRight />
          </button>
        ) : (
          <Link
            aria-label="Next page"
            className="flex h-10 w-10 items-center justify-center rounded border border-gray-300 bg-white"
            href={pageHref(activePage + 1)}
          >
            <ChevronRight />
          </Link>
        )}
      </div>
    </nav>
  );
}

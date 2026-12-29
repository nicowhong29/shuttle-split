"use client";

import { ChevronDown, CirclePlus, ListSortDescending } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface FilterSectionProps {
  sessionCount: number;
  venues: string[];
  selectedVenue: string;
  sort: string;
}

export default function FilterSection({
  sessionCount,
  venues,
  selectedVenue,
  sort,
}: FilterSectionProps) {
  const router = useRouter();

  const updateFilters = (nextVenue: string, nextSort: string) => {
    const params = new URLSearchParams();
    if (nextVenue !== "default") {
      params.set("venue", nextVenue);
    }
    if (nextSort !== "recent") {
      params.set("sort", nextSort);
    }
    const query = params.toString();
    router.replace(query ? `/dashboard?${query}` : "/dashboard");
  };

  return (
    <div className="rounded-2xl border border-pale-dark bg-white p-4 shadow-sm md:p-5">
      <div className="flex justify-between flex-col md:flex-row">
        <Link
          className="bg-primary-dark flex flex-1 md:flex-none items-center px-6 py-3 cursor-pointer rounded-xl text-white hover:bg-primary transition mb-3 md:mb-0"
          href="/session/new"
        >
          <CirclePlus className="mr-2" size={20} />
          <span className="font-bold">Create New Session</span>
        </Link>
        <div className="grid w-full min-w-0 grid-cols-2 gap-2 md:flex md:w-auto md:gap-0">
          <div className="relative min-w-0 md:mr-2">
            <select
              className="w-full min-w-0 appearance-none rounded-xl bg-pale py-2 pl-4 pr-10 text-base cursor-pointer outline-none h-full font-semibold md:w-64"
              name="venues"
              id="venues"
              value={selectedVenue}
              onChange={(event) =>
                updateFilters(event.currentTarget.value, sort)
              }
            >
              <option value="default">All Venues ({sessionCount})</option>
              {venues.map((venue) => (
                <option key={venue} value={venue}>
                  {venue}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 md:right-4 flex items-center">
              <ChevronDown size={20} />
            </div>
          </div>
          <div className="relative min-w-0">
            <select
              className="w-full min-w-0 appearance-none rounded-xl bg-pale py-2 pl-4 pr-10 text-base cursor-pointer outline-none h-full font-semibold md:w-44"
              name="sort"
              id="sort"
              value={sort}
              onChange={(event) =>
                updateFilters(selectedVenue, event.currentTarget.value)
              }
            >
              <option value="recent">Recent first</option>
              <option value="unpaid">Unpaid first</option>
              <option value="paid">Paid first</option>
              <option value="price-asc">Total price: low to high</option>
              <option value="price-desc">Total price: high to low</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center ">
              <ListSortDescending size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

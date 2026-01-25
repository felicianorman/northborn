import { getTours } from "@/api/tours";
import type { Tour } from "@/api/tours";

interface TourListProps {
  showUpcomingOnly?: boolean;
  limit?: number;
}

export default async function TourList({
  showUpcomingOnly = false,
  limit,
}: TourListProps) {
  let toursResponse;
  try {
    toursResponse = await getTours();
  } catch (err) {
    console.error("Error fetching tours:", err);
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center dark:border-red-800 dark:bg-red-900/20">
        <p className="text-red-600 dark:text-red-400">
          Error loading tours. Please try again later.
        </p>
      </div>
    );
  }

  const tours = toursResponse?.data || [];

  if (tours.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-zinc-600 dark:text-zinc-400">
          No tours available at this time.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour: Tour) => {
        // Format date for display
        const formattedDate = tour.Date
          ? new Date(tour.Date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "Date TBD";

        return (
          <div
            key={tour.id}
            className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex flex-col gap-4">
              {/* Date */}
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-zinc-500 dark:text-zinc-400"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <time className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {formattedDate}
                </time>
              </div>

              {/* Venue */}
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {tour.venue || "Venue TBD"}
              </h3>

              {/* Location */}
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-zinc-500 dark:text-zinc-400"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  {tour.location || "Location TBD"}
                </span>
              </div>

              {/* Tickets */}
              {tour.Tickets && (
                <div className="mt-2">
                  <a
                    href={tour.Tickets}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    Get Tickets
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

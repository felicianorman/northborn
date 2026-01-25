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
          No shows currently planned.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {tours.map((tour: Tour) => {
        // Format date: extract day and month abbreviation
        let dayNumber = "";
        let monthAbbr = "";
        if (tour.Date) {
          const date = new Date(tour.Date);
          dayNumber = date.getDate().toString().padStart(2, "0");
          monthAbbr = date.toLocaleDateString("en-US", { month: "short" });
        }

        return (
          <div
            key={tour.id}
            className="flex items-center justify-between gap-8 py-4 border-b border-zinc-800 dark:border-zinc-700"
          >
            {/* Date Column - Leftmost */}
            <div className="flex items-baseline gap-2 min-w-[80px]">
              <span className="text-3xl font-bold text-white font-spectral">
                {dayNumber || "--"}
              </span>
              <span className="text-sm text-white uppercase font-spectral">
                {monthAbbr || "---"}
              </span>
            </div>

            {/* Venue Column */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base text-white whitespace-nowrap overflow-hidden text-ellipsis font-spectral">
                {tour.venue || "Venue TBD"}
              </h3>
            </div>

            {/* Location Column */}
            <div className="min-w-[200px]">
              <span className="text-base text-white font-spectral">
                {tour.location || "Location TBD"}
              </span>
            </div>

            {/* Tickets Column - Rightmost */}
            <div className="flex gap-2 min-w-[180px] justify-end">
              {tour.Tickets ? (
                <a
                  href={tour.Tickets}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm text-white border border-white hover:bg-white hover:text-black transition-colors font-spectral"
                >
                  Tickets
                </a>
              ) : (
                <span className="px-4 py-2 text-sm text-zinc-500 border border-zinc-600 font-spectral">
                  Tickets
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

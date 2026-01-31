import { TourList } from "@/components/tour";

export const metadata = {
  title: "Tour Dates - Northborn",
  description: "Upcoming tour dates and concert information",
};

export default function TourPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 font-display">
            Tour Dates
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400 font-spectral">
            Catch us live at these upcoming shows
          </p>
        </div>
        <TourList showUpcomingOnly={true} />
      </div>
    </div>
  );
}

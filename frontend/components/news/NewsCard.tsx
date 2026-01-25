import Link from "next/link";
import type { News } from "@/api/news";

interface NewsCardProps {
  news: News;
}

export default function NewsCard({ news }: NewsCardProps) {
  const { id, title, content, publishedAt, createdAt } = news;

  // Format date for display
  const publishedDate = publishedAt || createdAt;
  const formattedDate = publishedDate
    ? new Date(publishedDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  // Extract excerpt from content (first 150 characters)
  // Remove HTML tags if present
  const textContent = content.replace(/<[^>]*>/g, "").trim();
  const excerpt = textContent.length > 150 
    ? `${textContent.substring(0, 150)}...` 
    : textContent;

  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-4">
        {/* Date */}
        {formattedDate && (
          <time className="text-sm text-zinc-500 dark:text-zinc-400">
            {formattedDate}
          </time>
        )}

        {/* Title */}
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          <Link 
            href={`/news/${id}`}
            className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            {title}
          </Link>
        </h2>

        {/* Excerpt */}
        <p className="text-zinc-600 dark:text-zinc-400 line-clamp-3">
          {excerpt || "No content available."}
        </p>

        {/* Read More Link */}
        <div>
          <Link
            href={`/news/${id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            Read more
            <svg
              className="h-4 w-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

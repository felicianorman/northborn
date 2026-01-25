import { getNewsById } from "@/api/news";

interface NewsDetailProps {
  id: number | string;
}

export default async function NewsDetail({ id }: NewsDetailProps) {
  let newsResponse;
  try {
    newsResponse = await getNewsById(id);
  } catch (err) {
    console.error("Error fetching news:", err);
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center dark:border-red-800 dark:bg-red-900/20">
        <p className="text-red-600 dark:text-red-400">
          Error loading news article. Please try again later.
        </p>
      </div>
    );
  }

  const news = newsResponse?.data;
  if (!news) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-zinc-600 dark:text-zinc-400">
          News article not found.
        </p>
      </div>
    );
  }

  const publishedDate = news.publishedAt || news.createdAt;
  const formattedDate = publishedDate
    ? new Date(publishedDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <article className="mx-auto max-w-4xl rounded-lg border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-6">
        {/* Date */}
        {formattedDate && (
          <time className="text-sm text-zinc-500 dark:text-zinc-400">
            {formattedDate}
          </time>
        )}

        {/* Title */}
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
          {news.title}
        </h1>

        {/* Content */}
        <div 
          className="prose prose-zinc dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: news.content }}
        />
      </div>
    </article>
  );
}

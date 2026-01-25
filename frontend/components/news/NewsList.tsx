import { getNews } from "@/api/news";
import NewsCard from "./NewsCard";

interface NewsListProps {
  limit?: number;
}

export default async function NewsList({ limit }: NewsListProps) {
  let newsResponse;
  try {
    newsResponse = await getNews();
  } catch (err) {
    console.error("Error fetching news:", err);
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center dark:border-red-800 dark:bg-red-900/20">
        <p className="text-red-600 dark:text-red-400">
          Error loading news. Please try again later.
        </p>
      </div>
    );
  }

  const news = newsResponse?.data || [];

  // Sort by published date (newest first)
  const sortedNews = [...news].sort((a, b) => {
    const dateA = new Date(a.publishedAt || a.createdAt).getTime();
    const dateB = new Date(b.publishedAt || b.createdAt).getTime();
    return dateB - dateA;
  });

  // Apply limit if provided
  const displayedNews = limit ? sortedNews.slice(0, limit) : sortedNews;

  if (displayedNews.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-zinc-600 dark:text-zinc-400">
          No news articles available at this time.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {displayedNews.map((article) => (
        <NewsCard key={article.id} news={article} />
      ))}
    </div>
  );
}

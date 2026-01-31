import { getNewsById } from "@/api/news";
import Image from "next/image";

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

  // Extract image URL from different possible formats
  const getImageUrl = () => {
    if (!news.image) return null;
    if (typeof news.image === "string") return news.image;
    if (typeof news.image === "object" && news.image.url) return news.image.url;
    return null;
  };

  const imageUrl = getImageUrl();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const fullImageUrl = imageUrl ? (imageUrl.startsWith("http") ? imageUrl : `${baseUrl}${imageUrl}`) : null;

  return (
    <article className="p-6 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 max-w-4xl mx-auto font-spectral">
      <div className="flex flex-col gap-6">
        {/* Date */}
        {formattedDate && (
          <time className="text-sm text-zinc-500 dark:text-zinc-400">
            {formattedDate}
          </time>
        )}


        {/* Image */}
        {fullImageUrl && (
          <div className="relative w-full h-96 overflow-hidden rounded-lg">
            {fullImageUrl.includes("localhost") || fullImageUrl.includes("127.0.0.1") ? (
              <img
                src={fullImageUrl}
                alt={news.title}
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            ) : (
              <Image
                src={fullImageUrl}
                alt={news.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
                fetchPriority="high"
              />
            )}
          </div>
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

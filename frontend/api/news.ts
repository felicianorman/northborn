export interface News {
  id: number;
  documentId: string;
  title: string;
  image?: string | { url: string } | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface NewsListResponse {
  data: News[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface NewsResponse {
  data: News;
  meta?: Record<string, unknown>;
}

export async function getNews(): Promise<NewsListResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const url = new URL(`${baseUrl}/api/news`);
  url.searchParams.append("populate", "image");

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 }, // Cache for 60 seconds
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch news: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

export async function getNewsById(id: number | string): Promise<NewsResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const url = new URL(`${baseUrl}/api/news/${id}`);
  url.searchParams.append("populate", "image");

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 }, // Cache for 60 seconds
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch news: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

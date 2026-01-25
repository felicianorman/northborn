export interface Tour {
  id: number;
  documentId: string;
  Date: string;
  venue: string;
  location: string;
  Tickets: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface ToursResponse {
  data: Tour[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export async function getTours(): Promise<ToursResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const url = `${baseUrl}/api/tours`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 }, // Cache for 60 seconds
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch tours: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}


import { z } from "zod";

const filtersSchema = z.object({
  limit: z.coerce.number().int().min(1).max(30).catch(5),
  page: z.coerce.number().int().min(1).catch(1),
  q: z.string().trim().optional(),
  category: z.string().trim().optional(),
});

export type DataFilters = z.infer<typeof filtersSchema>;

function getParam(
  value: string | string[] | undefined,
): string | undefined {
  const next = Array.isArray(value) ? value[0] : value;
  return next?.trim() || undefined;
}

export function parseSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): DataFilters {
  return filtersSchema.parse({
    limit: getParam(searchParams.limit),
    page: getParam(searchParams.page),
    q: getParam(searchParams.q),
    category: getParam(searchParams.category),
  });
}

export function getSkipOffset(filters: DataFilters) {
  return (filters.page - 1) * filters.limit;
}

export function buildSearchHref(
  basePath: string,
  filters: DataFilters,
  page: number,
) {
  const params = new URLSearchParams();

  if (filters.limit !== 5) {
    params.set("limit", String(filters.limit));
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  if (filters.q) {
    params.set("q", filters.q);
  }

  if (filters.category) {
    params.set("category", filters.category);
  }

  const query = params.toString();

  return query ? `${basePath}?${query}` : basePath;
}

export function getTotalPages(total: number, limit: number) {
  return Math.max(1, Math.ceil(total / limit));
}

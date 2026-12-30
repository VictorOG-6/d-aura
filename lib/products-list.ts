import { Product } from "@/types";

export type ProductsListResult = {
  products: Product[];
  total: number | null;
};

function readTotal(payload: Record<string, unknown>): number | null {
  if (typeof payload.total === "number") return payload.total;
  if (typeof payload.total_count === "number") return payload.total_count;
  if (typeof payload.count === "number") return payload.count;
  return null;
}

/** Normalize `/product` list responses (array or paginated object). */
export function parseProductsListResponse(data: unknown): ProductsListResult {
  if (Array.isArray(data)) {
    return { products: data as Product[], total: null };
  }

  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    const nested = record.data;
    if (nested && typeof nested === "object" && !Array.isArray(nested)) {
      const inner = nested as Record<string, unknown>;
      const items = inner.items ?? inner.products ?? inner.results;
      if (Array.isArray(items)) {
        return {
          products: items as Product[],
          total: readTotal(inner) ?? readTotal(record),
        };
      }
    }

    const items = record.items ?? record.products ?? record.results;
    if (Array.isArray(items)) {
      return {
        products: items as Product[],
        total: readTotal(record),
      };
    }
  }

  return { products: [], total: null };
}
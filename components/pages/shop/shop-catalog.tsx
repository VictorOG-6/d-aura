"use client";

import { ShopProductCard } from "@/components/pages/shop/shop-product-card";
import useFetchActiveProductSizes from "@/hooks/product/use-fetch-active-product-sizes";
import useFetchProducts from "@/hooks/product/use-fetch-products";
import useFetchProductCategoriesSummary from "@/hooks/product/use-fetch-product-categories-summary";
import { parseProductsListResponse } from "@/lib/products-list";
import { cn } from "@/lib/utils";
import { ProductCategoriesSummary } from "@/types";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const ALL_CATEGORIES = "all";

export function ShopCatalog() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORIES);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sizeOpen, setSizeOpen] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const { data: categories, isLoading: isCategoriesLoading } =
    useFetchProductCategoriesSummary({ status: "published" });

  const { data: activeSizes = [], isLoading: isSizesLoading } =
    useFetchActiveProductSizes();

  const { data: productsResponse, isLoading: isProductsLoading } =
    useFetchProducts({
      page,
      page_size: pageSize,
      status: "published",
      category:
        activeCategory === ALL_CATEGORIES ? undefined : activeCategory,
      size: selectedSizes.length > 0 ? selectedSizes : undefined,
    });

  const { products, total: apiTotal } = useMemo(
    () => parseProductsListResponse(productsResponse),
    [productsResponse],
  );

  const isLoading =
    isCategoriesLoading || isSizesLoading || isProductsLoading;
  const hasNextPage = products.length === pageSize;
  const from = products.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = (page - 1) * pageSize + products.length;

  const showingLabel = useMemo(() => {
    if (products.length === 0) return "No products to show";
    if (apiTotal != null) {
      return `Showing ${from}–${to} of ${apiTotal}`;
    }
    if (hasNextPage) {
      return `Showing ${from}–${to}`;
    }
    return `Showing ${from}–${to} of ${to}`;
  }, [apiTotal, from, hasNextPage, products.length, to]);

  const toggleSize = (size: string) => {
    setSelectedSizes((current) =>
      current.includes(size)
        ? current.filter((entry) => entry !== size)
        : [...current, size],
    );
    setPage(1);
  };

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-10 md:px-8 lg:grid-cols-[220px_1fr] lg:gap-12 lg:py-14">
      <aside className="space-y-8">
        <div>
          <h2 className="text-base font-semibold text-daura-charcoal">
            Categories
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory(ALL_CATEGORIES);
                  setPage(1);
                }}
                className={cn(
                  "w-full rounded-full px-4 py-2 text-left text-sm transition-colors",
                  activeCategory === ALL_CATEGORIES
                    ? "bg-gradient-to-r from-daura-burgundy to-daura-charcoal font-medium text-white"
                    : "text-daura-charcoal hover:text-daura-burgundy",
                )}
              >
                All
              </button>
            </li>
            {isCategoriesLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <li
                  key={index}
                  className="h-9 animate-pulse rounded-full bg-daura-border/40"
                />
              ))
            ) : (
              categories?.map((category: ProductCategoriesSummary) => {
                const active = activeCategory === category.category;
                return (
                  <li key={category.category}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory(category.category);
                        setPage(1);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 rounded-full px-4 py-2 text-left text-sm transition-colors",
                        active
                          ? "bg-gradient-to-r from-daura-burgundy to-daura-charcoal font-medium text-white"
                          : "text-daura-charcoal hover:text-daura-burgundy",
                      )}
                    >
                      <span className="capitalize">{category.category}</span>
                      <span
                        className={cn(
                          "text-xs tabular-nums",
                          active ? "text-white/80" : "text-daura-muted",
                        )}
                      >
                        {category.product_count}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-daura-charcoal">
            Filter by
          </h2>
          <div className="mt-4">
            <button
              type="button"
              className="flex w-full items-center justify-between text-sm font-medium text-daura-charcoal"
              onClick={() => setSizeOpen((open) => !open)}
              aria-expanded={sizeOpen}
            >
              Size
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  sizeOpen && "rotate-180",
                )}
              />
            </button>
            {sizeOpen ? (
              isSizesLoading ? (
                <ul className="mt-3 space-y-2 pl-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <li
                      key={index}
                      className="h-5 animate-pulse rounded bg-daura-border/40"
                    />
                  ))}
                </ul>
              ) : activeSizes.length === 0 ? (
                <p className="mt-3 text-xs text-daura-muted">
                  No sizes available yet.
                </p>
              ) : (
                <ul className="mt-3 space-y-2 pl-1">
                  {activeSizes.map((size) => (
                    <li key={size}>
                      <label className="flex cursor-pointer items-center gap-2 text-sm text-daura-muted">
                        <input
                          type="checkbox"
                          checked={selectedSizes.includes(size)}
                          onChange={() => toggleSize(size)}
                          className="h-4 w-4 rounded border-daura-border accent-daura-burgundy"
                        />
                        <span className="uppercase">{size}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              )
            ) : null}
          </div>
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="text-sm text-daura-muted">{showingLabel}</p>
            <div className="flex gap-1">
              <button
                type="button"
                disabled={page <= 1 || isLoading}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="flex h-8 w-8 items-center justify-center rounded border border-daura-border disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={!hasNextPage || isLoading}
                onClick={() => setPage((p) => p + 1)}
                className="flex h-8 w-8 items-center justify-center rounded border border-daura-border disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] animate-pulse rounded-lg bg-daura-border/50"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-daura-muted">
            No pieces match your filters yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 md:gap-6">
            {products.map((product) => (
              <ShopProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
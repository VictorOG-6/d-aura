"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { normalizeProductSizes } from "@/lib/product-sizes";
import { $http } from "@/lib/http";
import { productKeys } from "@/lib/react-query/query-keys";
import { ProductSizeOption } from "@/types";

const useFetchActiveProductSizes = () => {
  return useQuery<ProductSizeOption[]>({
    queryKey: productKeys.activeSizes(),
    queryFn: async () => {
      const response = await $http.get<unknown>("/product/sizes/active");
      return normalizeProductSizes(response.data);
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
};

export default useFetchActiveProductSizes;
"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { normalizeProductSizes } from "@/lib/product-sizes";
import { $http } from "@/lib/http";
import { productKeys } from "@/lib/react-query/query-keys";
import { ProductSizeOption } from "@/types";

const useFetchProductSizes = () => {
  return useQuery<ProductSizeOption[]>({
    queryKey: productKeys.sizes(),
    queryFn: async () => {
      const response = await $http.get<unknown>("/product/sizes");
      return normalizeProductSizes(response.data);
    },
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });
};

export default useFetchProductSizes;
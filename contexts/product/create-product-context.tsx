"use client";

import {
  Pagination,
  Product,
  ProductEditFormData,
  ProductStatus,
} from "@/types";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useCallback,
  useState,
} from "react";

type ProductStatusFilter = ProductStatus | "all";

type CreateProductContextType = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  createProductData: ProductEditFormData;
  setCreateProductData: Dispatch<SetStateAction<ProductEditFormData>>;
  isEditMode: boolean;
  setIsEditMode: Dispatch<SetStateAction<boolean>>;
  searchValue: string;
  setSearchValue: Dispatch<SetStateAction<string>>;
  statusFilter: ProductStatusFilter;
  setStatusFilter: Dispatch<SetStateAction<ProductStatusFilter>>;
  pagination: Pagination;
  setPagination: Dispatch<SetStateAction<Pagination>>;
  categoryFilter: string;
  setCategoryFilter: Dispatch<SetStateAction<string>>;
};

const CreateProductContext = createContext({} as CreateProductContextType);

export const useCreateProductContext = () => {
  const ctx = useContext(CreateProductContext);

  if (typeof ctx.setCreateProductData !== "function") {
    throw new Error(
      "[useCreateProductContext] must be used within a CreateProductProvider",
    );
  }

  return ctx;
};

const CreateProductProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [createProductData, setCreateProductData] =
    useState<ProductEditFormData>({} as ProductEditFormData);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<ProductStatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [pagination, setPagination] = useState<Pagination>({
    pageIndex: 0,
    pageSize: 10,
  });

  const setIsOpenAndReset = useCallback<Dispatch<SetStateAction<boolean>>>(
    (value) => {
      setIsOpen((previous) => {
        const next = typeof value === "function" ? value(previous) : value;

        if (previous && !next) {
          setCreateProductData({} as ProductEditFormData);
          setIsEditMode(false);
        }

        return next;
      });
    },
    [],
  );

  const value = {
    isOpen,
    setIsOpen: setIsOpenAndReset,
    createProductData,
    setCreateProductData,
    isEditMode,
    setIsEditMode,
    searchValue,
    setSearchValue,
    statusFilter,
    setStatusFilter,
    pagination,
    setPagination,
    categoryFilter,
    setCategoryFilter,
  };

  return (
    <CreateProductContext.Provider value={value}>
      {children}
    </CreateProductContext.Provider>
  );
};

export default CreateProductProvider;

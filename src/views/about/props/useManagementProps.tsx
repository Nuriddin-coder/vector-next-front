"use client";
import { PaginationLeftIcon } from "@/assets/icons/pagination-left-icon";
import { PaginationRightIcon } from "@/assets/icons/pagination-right-icon";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import React, { useState, useEffect } from "react";

// Define the type for certificates data
interface CertificateData {
  id: number;
  [key: string]: any;
}

interface CertificatesResponse {
  data: CertificateData[];
  pagination: {
    current_page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}

export const useManagementProps = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const t = useTranslations();
  const locale = useLocale();

  const { data, isFetching } = useFetchData<CertificatesResponse>({
    url: "/management-people",
    params: { isParent: true, page: currentPage, limit: 30 },
  });

  // Update currentPage when API response changes
  useEffect(() => {
    if (data?.pagination?.current_page) {
      setCurrentPage(data.pagination.current_page);
    }
  }, [data?.pagination?.current_page]);

  // Get pagination data from API response
  const pagination = data?.pagination || {};
  const total = data?.pagination?.total || 0;
  const totalPages = data?.pagination?.total_pages || 1;
  const limit = data?.pagination?.limit || 30;

  const customItemRender = (
    page: number,
    type: string,
    originalElement: React.ReactNode
  ) => {
    if (type === "page") {
      const isActive = page === currentPage;
      return (
        <p
          className={`border md:w-[40px] md:h-[40px]  flex items-center justify-center rounded-[8px] font-semibold ${
            isActive
              ? "text-white bg-Primary_app"
              : "border-Clr_efef text-[#121212]"
          }`}
        >
          {page}
        </p>
      );
    }

    if (type === "jump-next" || type === "jump-prev") {
      return (
        <p className="md:w-[40px] md:h-[40px] flex items-center justify-center">
          ...
        </p>
      );
    }

    if (type === "prev") {
      return (
        <p className="border rounded-[8px] border-Clr_efef md:w-[40px] w-[34px] h-[34px] md:h-[40px] flex items-center justify-center">
          <PaginationLeftIcon />
        </p>
      );
    }

    if (type === "next") {
      return (
        <p className="border rounded-[8px] border-Clr_efef md:w-[40px] w-[34px] h-[34px] md:h-[40px] flex items-center justify-center">
          <PaginationRightIcon />
        </p>
      );
    }

    return originalElement;
  };

  return {
    t,
    data: get(data, "data", []),
    isFetching,
    currentPage,
    setCurrentPage,
    customItemRender,
    pagination,
    total,
    totalPages,
    limit,
    locale,
  };
};

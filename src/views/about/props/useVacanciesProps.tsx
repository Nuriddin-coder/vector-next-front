"use client";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState, useEffect } from "react";

/// Icon's :
import { PaginationRightIcon } from "@/assets/icons/pagination-right-icon";
import { PaginationLeftIcon } from "@/assets/icons/pagination-left-icon";
import { useFetchData } from "@/hooks";
import { IVacancyResponse } from "@/types";

export const useVacanciesProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openDialog, setOpenDialog] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [vacId, setVacId] = useState<any>("");

  // Build API parameters
  const apiParams = useMemo(() => {
    const params: any = {
      isParent: true,
      page: currentPage,
      limit: 6,
    };

    // Only add category parameter if it's not "all"
    if (selectedCategory !== "all") {
      params.category = selectedCategory;
    }

    return params;
  }, [currentPage, selectedCategory]);

  const { data, isFetching, error, refetch } = useFetchData<IVacancyResponse>({
    url: "/vacancies",
    params: apiParams,
  });

  // Debug log for API response
  useEffect(() => {
    if (data) {
      console.log("API Response:", {
        total: data.pagination?.total,
        currentPage: data.pagination?.current_page,
        category: selectedCategory,
        dataLength: data.data?.length,
        categories: data.data?.map((item) => item.category),
        allData: data.data,
      });
    }
  }, [data, selectedCategory]);

  // Retry mechanism for failed requests
  useEffect(() => {
    if (error && retryCount < 3) {
      const timer = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        refetch();
      }, 2000 * (retryCount + 1)); // Exponential backoff

      return () => clearTimeout(timer);
    }
  }, [error, retryCount, refetch]);

  // Reset retry count on successful data fetch
  useEffect(() => {
    if (data && retryCount > 0) {
      setRetryCount(0);
    }
  }, [data, retryCount]);

  // Extract vacancies data and pagination from API response
  const allVacanciesData = data?.data || [];
  const pagination = data?.pagination || {
    current_page: 1,
    total: 0,
    total_pages: 1,
    limit: 10,
  };

  // Client-side filtering as fallback if API filtering doesn't work
  const filteredVacanciesData = useMemo(() => {
    if (selectedCategory === "all") {
      return allVacanciesData;
    }

    const normalizedSelected = String(selectedCategory).toLowerCase();
    return allVacanciesData.filter(
      (vacancy) =>
        String(vacancy.category || "").toLowerCase() === normalizedSelected
    );
  }, [allVacanciesData, selectedCategory]);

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

  // Get available categories from the API data
  const availableCategories = useMemo(() => {
    const categories = new Set<string>();
    allVacanciesData.forEach((vacancy) => {
      if (vacancy.category) {
        categories.add(vacancy.category);
      }
    });
    return ["all", ...Array.from(categories)];
  }, [allVacanciesData]);

  const handleApplyClick = (id: string) => {
    setVacId(id);
    setOpenDialog(true);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCategoryChange = (category: string) => {
    console.log("Category changed to:", category); // Debug log
    setSelectedCategory(category);
    setCurrentPage(1); // Reset to first page when changing category
  };

  const handleRetry = () => {
    setRetryCount(0);
    refetch();
  };

  return {
    t,
    data: filteredVacanciesData,
    isFetching,
    error,
    retryCount,
    customItemRender,
    setCurrentPage: handlePageChange,
    currentPage,
    setSelectedCategory: handleCategoryChange,
    selectedCategory,
    filteredJobs: filteredVacanciesData, // Use filtered data
    setOpenDialog,
    openDialog,
    handleApplyClick,
    pagination,
    availableCategories,
    handleRetry,
    locale,
    vacId,
  };
};

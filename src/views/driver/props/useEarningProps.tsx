"use client";
import { useFetchData } from "@/hooks";
import { MainComponentType, NameNullType } from "@/types/home";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import { fileUrl } from "@/constants/data";
import { useState } from "react";

export const useEarningProps = () => {
  const t = useTranslations();
  const locale = useLocale();


  const { data: componentData, isLoading: componentLoading } =
    useFetchData<MainComponentType>({
      url: "/components",
      params: {
        isParent: true,
        page: 1,
        limit: 30,
        slug: "Earnings",
        is_active: true,
      },
    });

  const mainData = get(componentData, "data.name_null", []);
  const getDataByOrderNums = (nums: number[]) =>
    nums
      ?.map((num) => mainData?.find((item: any) => item?.order_num === num))
      ?.filter((item) => item !== undefined) as NameNullType[];

  const { data: faqData, isFetching: faqLoading } = useFetchData({
    url: "faqs",
    params: { isParent: true, page: 1, limit: 30, faq_type: 2 },
  });

  return {
    t,
    getDataByOrderNums,
    componentLoading,
    fileUrl,
    locale,
    faqData: get(faqData, "data", []),
    faqLoading,
  };
};

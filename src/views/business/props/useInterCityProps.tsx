"use client";
import { fileUrl } from "@/constants/data";
import { useFetchData, useQueryParams } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

export const useInterCityProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const { getQueryParams } = useQueryParams();
  const { service_id } = getQueryParams();

  const { data, isFetching } = useFetchData({
    url: "/components",
    params: { isParent: true, page: 1, limit: 30, slug: "Intercity" },
  });

  const { data: faqData, isFetching: faqFetching } = useFetchData({
    url: "/faqs",
    params: { isParent: true, page: 1, limit: 30, faq_type: "10" },
  });

  const AmbulanceNumbersData = useFetchData({
    url: "/numbers",
    params: { isParent: true, page: 1, limit: 30, service_id: service_id },
  });

  const dataNull = get(data, "data.name_null", []);
  const dataNotNull = get(data, "data.name_not_null", []);

  const getInterCityDataByOrderNums = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;

  return {
    faqData: get(faqData, "data", []),
    isFetching,
    AmbulanceNumbersData: get(AmbulanceNumbersData, "data.data", []),
    dataNotNull,
    getInterCityDataByOrderNums,
    t,
    locale,
    fileUrl,
  };
};

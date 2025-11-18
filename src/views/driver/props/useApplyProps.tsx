"use client";
import { fileUrl } from "@/constants/data";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

export const useApplyProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const swiperRef = useRef<any>(null);

  const { data, isFetching } = useFetchData({
    url: "faqs",
    params: { isParent: true, page: 1, limit: 30, faq_type: 3 },
  });

  const becomeDriverData = useFetchData({
    url: "/components",
    params: { isParent: true, page: 1, limit: 30, slug: "Becoming_a_driver" },
  });

  const dataNull = get(becomeDriverData, "data.data.name_null", []);
  const getbecomeDriverDataByOrderNums = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;

  return {
    data: get(data, "data", []),
    getbecomeDriverDataByOrderNums,
    becomeDriverDataFetching: get(becomeDriverData, "isFetching", false),
    isFetching,
    locale,
    t,
    fileUrl,
    swiperRef,
  };
};

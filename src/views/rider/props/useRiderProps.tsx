"use client";
import { fileUrl } from "@/constants/data";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
export const useRiderProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const swiperRef = useRef<any>(null);
  const swiperSecondaryRef = useRef<any>(null);

  const riderMainData = useFetchData({
    url: "/components",
    params: {
      isParent: true,
      page: 1,
      limit: 30,
      slug: "Rider",
      is_active: true,
    },
  });

  const dataNull = get(riderMainData, "data.data.name_null", []);
  const getRiderMainDataByOrderNums = (nums: number[]) =>
    nums
      ?.map((num: number) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item) => item !== undefined) as any;

  const getRiderData = useFetchData({
    url: "/components",
    params: {
      isParent: true,
      page: 1,
      limit: 30,
      slug: "Get_a_ride",
      is_active: true,
    },
  });

  const getRideNull = get(getRiderData, "data.data.name_null", []);

  const getRiderDataByOrderNums = (nums: number[]) =>
    nums
      ?.map((num) => getRideNull?.find((item: any) => item?.order_num === num))
      ?.filter((item) => item !== undefined) as any;

  return {
    getRiderMainDataByOrderNums,
    getRiderDataByOrderNums,
    getRiderDataFetching: get(getRiderData, "isFetching", false),
    locale,
    t,
    fileUrl,
    swiperRef,
    swiperSecondaryRef,
  };
};

export const useForBusinessProps = () => {
  const t = useTranslations();
  const locale = useLocale();

  const { data, isFetching } = useFetchData({
    url: "/components",
    params: {
      isParent: true,
      page: 1,
      limit: 30,
      slug: "For_your_business",
      is_active: true,
    },
  });

  const dataNull = get(data, "data.name_null", []);
  const getForBusinessDataByOrderNums = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;

  return { t, locale, getForBusinessDataByOrderNums, isFetching, fileUrl };
};

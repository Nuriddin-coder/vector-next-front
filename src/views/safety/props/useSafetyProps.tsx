"use client";
import { get } from "lodash";
import { useFetchData } from "../../../hooks";
import { useLocale, useTranslations } from "next-intl";
import { fileUrl } from "@/constants/data";

export const useSafetyProps = () => {
  const t = useTranslations();
  const locale = useLocale();

  const { data, isLoading } = useFetchData({
    url: "/components",
    params: {
      isParent: true,
      page: 1,
      limit: 30,
      slug: "Safety_and_confidence",
    },
  });

  const getNull = get(data, "data.name_null", []);

  const getDataByOrderNums = (nums: number[]) =>
    nums
      ?.map((num) => getNull?.find((item: any) => item?.order_num === num))
      ?.filter((item) => item !== undefined) as any;

  return {
    getDataByOrderNums,
    isLoading,
    locale,
    t,
    fileUrl,
  };
};

"use client";
import { fileUrl } from "@/constants/data";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";

export const useContactProps = () => {
  const locale = useLocale();
  const t = useTranslations();

  const { data, isFetching } = useFetchData({
    url: "/components",
    params: { isParent: true, page: 1, limit: 30, slug: "Contact_us" },
  });

  const dataNull = get(data, "data.name_null", []);

  const getDataByOrderNums = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;

  return {
    getDataByOrderNums,
    isFetching,
    fileUrl,
    locale,
    t,
  };
};

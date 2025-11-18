"use client";
import { fileUrl } from "@/constants/data";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";

export const useAboutProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const { data, isFetching } = useFetchData({
    url: "/components",
    params: {
      isParent: true,
      page: 1,
      limit: 30,
      slug: "about_main",
      is_active: true,
    },
  });

  const dataNull = get(data, "data.name_null", []);

  const getData = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;
  return {
    t,
    getData,
    isFetching,
    locale,
    fileUrl,
  };
};

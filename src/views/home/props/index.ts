"use client";

/// Hook's :
import { useFetchData } from "@/hooks";

/// Types :
import { MainComponentType, NameNullType } from "@/types/home";

/// Utils :
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import { fileUrl } from "@/constants/data";
import { Link } from "@/components";

export const useHomePageProps = () => {
  const t = useTranslations();
  const locale = useLocale();

  const { data: componentData, isLoading: componentLoading } =
    useFetchData<MainComponentType>({
      url: "/components",
      params: {
        isParent: true,
        page: 1,
        limit: 30,
        slug: "Main_Page",
        is_active: true,
      },
    });

  const mainData = get(componentData, "data.name_null", []);
  const getDataByOrderNums = (nums: number[]) =>
    nums
      ?.map((num) => mainData?.find((item: any) => item?.order_num === num))
      ?.filter((item) => item !== undefined) as NameNullType[];


  return {
    t,
    fileUrl,
    locale,
    Link,
    getDataByOrderNums,
    componentLoading: get(componentData, "isLoading", false),
  };
};

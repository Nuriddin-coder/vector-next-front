import { fileUrl } from "@/constants/data";
import { useFetchData, useQueryParams } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import React from "react";

export const useAmbulanceProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const { getQueryParams } = useQueryParams();

  const { service_id } = getQueryParams();

  const { data, isFetching } = useFetchData({
    url: "/components",
    params: { isParent: true, page: 1, limit: 30, slug: "ambulance" },
  });

  const { data: faqData, isFetching: faqFetching } = useFetchData({
    url: "/faqs",
    params: { isParent: true, page: 1, limit: 30, faq_type: "5" },
  });

  const BusinessNumbersData = useFetchData({
    url: "/numbers",
    params: { isParent: true, page: 1, limit: 30, service_id: service_id },
  });

  const dataNull = get(data, "data.name_null", []);

  const getAmbulanceDataByOrderNums = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;

  return {
    faqData: get(faqData, "data", []),
    isFetching,
    BusinessNumbersData: get(BusinessNumbersData, "data.data", []),
    getAmbulanceDataByOrderNums,
    t,
    locale,
    fileUrl,
  };
};

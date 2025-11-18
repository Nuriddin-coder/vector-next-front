import { fileUrl } from "@/constants/data";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";

export const useBusinessProps = () => {
  const t = useTranslations();
  const locale = useLocale();

  const { data, isFetching } = useFetchData({
    url: "/business-services",
    params: { isParent: true, page: 1, limit: 30 },
  });

  const { data: businessData, isFetching: businessFetching } = useFetchData({
    url: "/components",
    params: { isParent: true, page: 1, limit: 30, slug: "Business" },
  });

  const { data: faqData, isFetching: faqFetching } = useFetchData({
    url: "/faqs",
    params: { isParent: true, page: 1, limit: 30, faq_type: "1" },
  });

  const dataNull = get(businessData, "data.name_null", []);

  const getBusinessDataByOrderNums = (nums: any) =>
    nums
      ?.map((num: any) =>
        dataNull?.find((item: any) => item?.order_num === num)
      )
      ?.filter((item: any) => item !== undefined) as any;

  return {
    data: get(data, "data", []),
    faqData: get(faqData, "data", []),
    getBusinessDataByOrderNums,
    businessFetching,
    t,
    locale,
    fileUrl,
  };
};

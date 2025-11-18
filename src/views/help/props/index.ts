"use client";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useFetchData, useMatchMedia, useQueryParams } from "@/hooks";
import { usePathname } from "next/navigation";
import { get } from "lodash";

import { fileUrl } from "@/constants/data";

export const useHelpProps = () => {
  const t = useTranslations();
  const { getQueryParams, setQueryParams } = useQueryParams();
  const pathname = usePathname();
  const isMedio = useMatchMedia(1024);
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const pathDiver = useMemo(
    () => pathname.split("/").includes("driver"),
    [pathname]
  );

  const params = getQueryParams();

  const { data, isFetching } = useFetchData({
    url: "/topics/tree",
    params: { isParent: true, page: 1, limit: 30 },
  });

  const answerData = useFetchData<any>({
    enabled: !!params?.childTabId,
    url: `/answers/${params?.childTabId}`,
    params: {},
  });

  const menuData = useMemo(() => {
    const menuItem =
      get(data, "data", [])?.map((item: any) => {
        const key = item.id;
        return {
          key,
          label: item.title[locale],
          children: item.children
            ? item.children.map((child: any) => ({
                key: child.id,
                label: child?.title[locale],
              }))
            : undefined,
        };
      }) || [];

    const formDor = {
      key: "form",
      label: t("application"),
    };

    return [...menuItem, formDor];
  }, [data, locale, t]);

  return {
    data: get(data, "data", []),
    answerData: get(answerData, "data", []),
    isAnswerFetching: get(answerData, "isFetching", false),
    isFetching,
    locale,
    fileUrl,
    keyTab: params?.childTabId || "",
    defaultOpenKeys: params?.parentTabId || "",
    menuData,
    pathDiver,
    isMedio,
    setTab: (childTabId: string, parentTabId: string) => {
      setQueryParams({ childTabId, parentTabId });
    },
    open,
    showDrawer,
    onClose,
    t,
  };
};

"use client";
import { regions } from "@/data/city";
import { useFetchData } from "@/hooks";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { fileUrl } from "@/constants/data";

export const useCityProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const { data, isFetching } = useFetchData({
    url: "regions",
    params: { isParent: true, page: 1, limit: 30, name: searchTerm },
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(inputValue);
    }, 200);
    return () => {
      clearTimeout(handler);
    };
  }, [inputValue, setSearchTerm]);

  const driverCitiesSingleData = useFetchData({
    url: "/components",
    params: { page: 1, limit: 30, slug: "Cities_driver" },
  });

  const mainCityData = get(driverCitiesSingleData, "data.data.name_null", []);

  const getDriverCityDataByOrderNums = (nums: number[]) =>
    nums
      ?.map((num) => mainCityData?.find((item: any) => item?.order_num === num))
      ?.filter((item) => item !== undefined) as any;

  const mainData = getDriverCityDataByOrderNums([1]);
  const infosCardData = getDriverCityDataByOrderNums([2, 3, 4]);
  const infosBottomData = getDriverCityDataByOrderNums([5, 6]);

  // Match ids regardless of type discrepancies (string vs number)
  const region = regions.find((region) => String(region.id) === String(id));
  const selectedRegion = region;

  const regionByIdData = useFetchData({
    url: `/regions/${id}`,
    params: {},
  });

  return {
    data: get(data, "data", []),
    isFetching,
    regionByIdData: get(regionByIdData, "data", []),
    isLoadingByRegion: get(regionByIdData, "isFetching", false),
    t,
    inputValue,
    handleSearchChange,
    searchTerm,
    locale,
    selectedRegion,
    mainData,
    infosCardData,
    infosBottomData,
    fileUrl,
  };
};

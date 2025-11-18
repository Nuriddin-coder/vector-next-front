"use client";
import { hoc } from "@/utils";
import React from "react";
import { useRiderProps } from "../props/useRiderProps";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  DownloadSeciton,
  MainLoader,
} from "@/components";

export const GetRide = hoc(useRiderProps, (props) => {
  const { locale, getRiderDataFetching, getRiderDataByOrderNums, fileUrl, t } =
    props;

  return (
    <div>
      {getRiderDataFetching ? (
        <MainLoader />
      ) : (
        <>
          <ComponentSectionSecond
            data={getRiderDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <DownloadSeciton
            data={getRiderDataByOrderNums([2])}
            dataSecond={getRiderDataByOrderNums([3])}
            fileUrl={fileUrl}
            locale={locale}
            t={t}
          />
        </>
      )}
    </div>
  );
});

"use client";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  ComponentSectionThird,
  MainLoader,
  scrollToTop,
} from "@/components";
import { hoc } from "@/utils";
import React from "react";
import { useDriverProps } from "../props";

export const DriverPage = hoc(useDriverProps, (props) => {
  const { componentLoading, getDataByOrderNums, locale, fileUrl } =
    props;

  return (
    <div className="overflow-hidden">
      {componentLoading ? (
        <MainLoader />
      ) : (
        <>
          <ComponentSectionFirst
            data={getDataByOrderNums([1])}
            fileUrl={fileUrl}
            locale={locale}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([2])}
            fileUrl={fileUrl}
            locale={locale}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionThird
            data={getDataByOrderNums([3])}
            fileUrl={fileUrl}
            locale={locale}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionFirst
            data={getDataByOrderNums([4])}
            fileUrl={fileUrl}
            locale={locale}
            scrollToTop={scrollToTop}
          />
        </>
      )}
    </div>
  );
});

"use client";
import { hoc } from "@/utils";
import React from "react";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  MainLoader,
} from "@/components";
import { useProductProps } from "../props/useProductProps";

export const Product = hoc(useProductProps, (props) => {
  const { getDataByOrderNums, locale, fileUrl, isFetching } = props;

  return (
    <>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          {/* <ComponentSectionSecond
            data={getDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          /> */}
          <ComponentSectionFirst
            data={getDataByOrderNums([5])}
            locale={locale}
            fileUrl={fileUrl}
          />
          <ComponentSectionSecond
            data={getDataByOrderNums([6])}
            locale={locale}
            fileUrl={fileUrl}
          />
        </>
      )}
    </>
  );
});

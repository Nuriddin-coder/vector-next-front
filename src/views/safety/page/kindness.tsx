"use client";
import React from "react";
import { useKindnessProps } from "../props/useKindnessProps";
import { hoc } from "@/utils";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  MainLoader,
} from "@/components";
import { Head } from "../component/head";
import { KindnessComponent } from "../component/kindness-component";

export const Kindness = hoc(useKindnessProps, (props) => {
  const { isLoading, getDataByOrderNums, locale, fileUrl } = props;

  return (
    <>
      {isLoading ? (
        <MainLoader />
      ) : (
        <div>
          <Head
            data={getDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <ComponentSectionFirst
            data={getDataByOrderNums([3])}
            fileUrl={fileUrl}
            locale={locale}
          />

          <KindnessComponent
            data={getDataByOrderNums([4])}
            secondData={getDataByOrderNums([5])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([6])}
            fileUrl={fileUrl}
            locale={locale}
          />
        </div>
      )}
    </>
  );
});

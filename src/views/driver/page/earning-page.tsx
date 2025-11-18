"use client";
import { hoc } from "@/utils";
import React from "react";
import { useEarningProps } from "../props/useEarningProps";
import { ComponentWithIcons, FaqAccodrion, MainLoader } from "@/components";
import { EarningHeader, Income, Trip } from "../component";

export const EarningPage = hoc(useEarningProps, (props) => {
  const { t, componentLoading, getDataByOrderNums, fileUrl, locale, faqData } =
    props;

  return (
    <>
      {componentLoading ? (
        <MainLoader />
      ) : (
        <>
          <EarningHeader
            data={getDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
          />

          <ComponentWithIcons
            data={getDataByOrderNums([13, 14, 15])}
            fileUrl={fileUrl}
            locale={locale}
          />

          <Trip data={getDataByOrderNums([2])} locale={locale} />

          <Income
            data={getDataByOrderNums([3])}
            secondData={getDataByOrderNums([4])}
            fileUrl={fileUrl}
            locale={locale}
          />

          <FaqAccodrion data={faqData} locale={locale} t={t} />
        </>
      )}
    </>
  );
});

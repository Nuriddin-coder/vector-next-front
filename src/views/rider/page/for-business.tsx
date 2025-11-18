"use client";
import { hoc } from "@/utils";
import React from "react";
import { useForBusinessProps } from "../props/useRiderProps";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  ComponentWithIcons,
  MainLoader,
} from "@/components";
import { Travel } from "../component";

export const ForBusiness = hoc(useForBusinessProps, (props) => {
  const { locale, fileUrl, t, isFetching, getForBusinessDataByOrderNums } =
    props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <ComponentSectionSecond
            data={getForBusinessDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <div>
            <h4
              data-aos="fade-down"
              data-aos-duration="700"
              className="container text-[rgb(12,11,49)] pt-[80px] text-[22px] font-bold leading-none max-md:text-center"
            >
              {t("riderbusiness.benefits.heading")}
            </h4>
            <ComponentWithIcons
              data={getForBusinessDataByOrderNums([2, 3, 4])}
              locale={locale}
              fileUrl={fileUrl}
              // t={t}
            />
          </div>

          <ComponentSectionFirst
            data={getForBusinessDataByOrderNums([5])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <Travel
            data={getForBusinessDataByOrderNums([6, 7, 8])}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
          />

          <ComponentSectionSecond
            data={getForBusinessDataByOrderNums([9])}
            locale={locale}
            fileUrl={fileUrl}
          />
        </>
      )}
    </div>
  );
});

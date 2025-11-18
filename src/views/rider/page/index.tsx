"use client";
import { hoc } from "@/utils";
import React from "react";
import { useRiderProps } from "../props/useRiderProps";
import {
  CommentSwiper,
  ComponentSectionFirst,
  ComponentSectionSecond,
  MainLoader,
  SwiperSecondary,
} from "@/components";
// import { MainSwiper } from "@/views/home/component";

export const RiderPage = hoc(useRiderProps, (props) => {
  const {
    locale,
    t,
    swiperRef,
    getRiderDataFetching,
    getRiderMainDataByOrderNums,
    fileUrl,
  } = props;
  return (
    <div>
      {getRiderDataFetching ? (
        <MainLoader />
      ) : (
        <>
          <div className="bgImgRider z-10 relative">
            <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center text-[20px] md:text-[24px] font-bold z-20">
              {t("riderHeadTitle")}
            </p>
          </div>
          <ComponentSectionFirst
            data={getRiderMainDataByOrderNums([1])}
            locale={locale}
            t={t}
            fileUrl={fileUrl}
          />

          <ComponentSectionSecond
            data={getRiderMainDataByOrderNums([2])}
            locale={locale}
            t={t}
            fileUrl={fileUrl}
          />

          {/* <MainSwiper /> */}

          <ComponentSectionSecond
            data={getRiderMainDataByOrderNums([3])}
            locale={locale}
            t={t}
            fileUrl={fileUrl}
          />

          <ComponentSectionFirst
            data={getRiderMainDataByOrderNums([4])}
            locale={locale}
            t={t}
            fileUrl={fileUrl}
          />

          {/* 
          <SwiperSecondary
            data={getRiderMainDataByOrderNums([5, 6, 7])}
            locale={locale}
            fileUrl={fileUrl}
            swiperRef={swiperRef}
            t={t}
          /> */}

          <ComponentSectionFirst
            data={getRiderMainDataByOrderNums([8])}
            locale={locale}
            t={t}
            fileUrl={fileUrl}
          />

          <CommentSwiper
            data={getRiderMainDataByOrderNums([9, 10, 11])}
            locale={locale}
            fileUrl={fileUrl}
            swiperRef={swiperRef}
          />
        </>
      )}
    </div>
  );
});

"use client";
import { hoc } from "@/utils";
import React from "react";
import { useApplyProps } from "../props/useApplyProps";
import {
  DownloadSeciton,
  FaqAccodrion,
  MainLoader,
  SwiperSecondary,
} from "@/components";
import { ApplyHead, Insurance, Why } from "../component/Apply";

export const Apply = hoc(useApplyProps, (props) => {
  const {
    data,
    becomeDriverDataFetching,
    getbecomeDriverDataByOrderNums,
    locale,
    fileUrl,
    t,
    swiperRef,
  } = props;

  return (
    <div>
      {becomeDriverDataFetching ? (
        <MainLoader />
      ) : (
        <>
          <ApplyHead
            becomeDriverData={getbecomeDriverDataByOrderNums([1])}
            locale={locale}
          />

          <Why
            data={getbecomeDriverDataByOrderNums([4, 5, 6, 7])}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
          />

          <div className="mt-[450px]">
            <SwiperSecondary
              data={getbecomeDriverDataByOrderNums([8, 9, 10])}
              locale={locale}
              fileUrl={fileUrl}
              swiperRef={swiperRef}
              t={t}
            />
          </div>

          <Insurance
            data={getbecomeDriverDataByOrderNums([11])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <DownloadSeciton
            data={getbecomeDriverDataByOrderNums([2])}
            dataSecond={getbecomeDriverDataByOrderNums([3])}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
          />

          <FaqAccodrion data={data} locale={locale} t={t} />
        </>
      )}
    </div>
  );
});

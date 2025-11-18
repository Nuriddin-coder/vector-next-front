"use client";
import { hoc } from "@/utils";
import React from "react";
import { useBusinessProps } from "../props/useBusinessProps";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  ComponentWithIcons,
  FaqAccodrion,
  MainLoader,
} from "@/components";

/// Image :
import Coin from "@/assets/images/coin.gif";
import { BusinessSwiper } from "../component";
import { MainPageSwiper } from "@/views/home/component/Main-PageSwiper";

export const MainPage = hoc(useBusinessProps, (props) => {
  const {
    t,
    locale,
    data,
    fileUrl,
    getBusinessDataByOrderNums,
    businessFetching,
    faqData,
  } = props;

  console.log(data, "dataaa");

  return (
    <div>
      {businessFetching ? (
        <MainLoader />
      ) : (
        <>
          <div className="pb-4 pt-[150px] relative bg-[#000]">
            <div className="flex flex-col md:flex-row gap-y-10 items-start justify-between container">
              <p className="text-[30px] md:text-[45px] lg:text-[60px] text-white pb-9 relative text-center lg:leading-19 max-w-[600px]">
                Vector tariffs{" "}
                <span className="block ml-[100px]">for Business</span>
                <img
                  src={Coin.src}
                  alt=""
                  className="lg:w-[55px] lg:h-[55px] md:top-10 md:right-[5px] h-[40px] w-[40px] absolute right-[-5px] top-3 lg:top-10 lg:right-0"
                />
              </p>
              <video
                className="w-[353px] md:w-[400px] xl:w-[535px]"
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                controlsList="nodownload noplaybackrate nofullscreen"
              >
                <source
                  src={fileUrl + `image_20250806112627.mp4`}
                  type="video/mp4"
                />
              </video>
            </div>
            <BusinessSwiper
              locale={locale}
              fileUrl={fileUrl}
              businessSwiperData={data}
            />
          </div>
          <ComponentSectionFirst
            data={getBusinessDataByOrderNums([5])}
            fileUrl={fileUrl}
            locale={locale}
          />

          <ComponentWithIcons
            data={getBusinessDataByOrderNums([2, 3, 4])}
            fileUrl={fileUrl}
            locale={locale}
          />

          <ComponentSectionFirst
            data={getBusinessDataByOrderNums([100])}
            fileUrl={fileUrl}
            locale={locale}
          />

          <MainPageSwiper
            data={getBusinessDataByOrderNums([104, 105, 106])}
            locale={locale}
            fileUrl={fileUrl}
          />
          {/* <ComponentSectionSecond
            data={getBusinessDataByOrderNums([104])}
            fileUrl={fileUrl}
            locale={locale}
          />
          <ComponentSectionFirst
            data={getBusinessDataByOrderNums([105])}
            fileUrl={fileUrl}
            locale={locale}
          />
          <ComponentSectionSecond
            data={getBusinessDataByOrderNums([106])}
            fileUrl={fileUrl}
            locale={locale}
          /> */}

          <ComponentWithIcons
            data={getBusinessDataByOrderNums([101, 102, 103])}
            fileUrl={fileUrl}
            locale={locale}
          />

          {/* <ComponentSectionSecond
            data={getBusinessDataByOrderNums([7])}
            fileUrl={fileUrl}
            locale={locale}
          /> */}

          <FaqAccodrion data={faqData} locale={locale} t={t} />
        </>
      )}
    </div>
  );
});

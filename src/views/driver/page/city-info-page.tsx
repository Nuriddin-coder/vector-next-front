"use client";
import { hoc } from "@/utils";
import React from "react";
import { useCityProps } from "../props/useCityProps";

import { Link, MainLoader } from "@/components";
import { ImLocation2 } from "react-icons/im";
import { Locale } from "@/types/home";
import { DriverCitiesMap } from "../component/City";

export const CityInfoPage = hoc(useCityProps, (props) => {
  const {
    regionByIdData,
    fileUrl,
    locale,
    isLoadingByRegion,
    infosBottomData,
    selectedRegion,
    mainData,
    infosCardData,
    t,
  } = props;

  return (
    <>
      {isLoadingByRegion ? (
        <MainLoader />
      ) : (
        <div>
          <div className="container lg:pl-[60px] mt-[160px] max-md:mt-[100px]">
            <div className="text-[15px] font-[700] leading-[24px] flex justify-start items-center gap-[33px]">
              <div className="flex items-center cursor-pointer">
                <ImLocation2 />
                <Link
                  href={`/driver/drivercities`}
                  className="font-[400] underline paragraph"
                >
                  {t("drivercity.findCity")}
                </Link>
              </div>
            </div>
            <h1 className="my-[24px] heading font-bold leading-none">
              {mainData[0]?.title[locale as Locale].replace(
                "/",
                // @ts-ignore
                regionByIdData?.name[locale as Locale]
              )}
            </h1>
            <Link href={mainData[0]?.btn_link}>
              <button className="button">
                {mainData[0]?.btn_text[locale as Locale]}
              </button>
            </Link>
          </div>
          <div
            className="bgDriveCity rounded-xl shadow-lg mx-3 md:mx-0 overflow-hidden mt-[87px] mb-[100px] max-md:mt-[50px] max-md:mb-[50px]"
            style={{
              // @ts-ignore

              backgroundImage: `url(${fileUrl + regionByIdData?.picture_url})`,
            }}
          ></div>
          <div className="container px-[120px] max-lg:px-[70px] max-md:px-[15px]">
            <p
              dangerouslySetInnerHTML={{
                __html: mainData[0]?.description[locale as Locale],
              }}
            ></p>
          </div>
          <DriverCitiesMap coordinates={selectedRegion?.coordinates} />

          <div className="container px-[120px] max-lg:px-[70px] max-md:px-[15px]">
            <div className="mt-[11px] mb-[138px] max-md:mb-[50px] grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 justify-center items-center gap-[50px] max-lg:gap-[20px]">
              {infosCardData?.map((info: any, idx: number) => {
                return (
                  <div className="mt-[20px]" key={info.id || idx}>
                    <h1 className="heading font-bold leading-none mb-[24px]">
                      {info?.title[locale as Locale]}
                    </h1>
                    <p
                      className="paragraph"
                      dangerouslySetInnerHTML={{
                        __html: info?.description[locale as Locale],
                      }}
                    ></p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="container px-[120px] max-lg:px-[70px] max-md:px-[0px] mb-[50px]"></div>
          <div className="container px-[120px] max-lg:px-[70px] max-md:px-[15px]">
            <p className="paragraph font-[400] leading-[22px]">
              {t("drivercity.earnSection2.title")}
            </p>
            <div className="mb-[117px]">
              {infosBottomData?.map((info: any, idx: number) => {
                return (
                  <div
                    key={info.id || idx}
                    className="flex items-center gap-[50px] mt-[24px] max-md:flex-col max-md:items-start"
                  >
                    <img
                      loading="lazy"
                      src={fileUrl + info?.picture_url}
                      alt="Getting approved"
                      className="min-w-[150px] min-h-[150px] object-contain"
                    />
                    <div>
                      <h1 className="heading font-bold leading-[39px]">
                        {info?.title[locale as Locale]}
                      </h1>
                      <p
                        className="paragraph font-[400] leading-[22px]"
                        dangerouslySetInnerHTML={{
                          __html: info?.description[locale as Locale],
                        }}
                      ></p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
});

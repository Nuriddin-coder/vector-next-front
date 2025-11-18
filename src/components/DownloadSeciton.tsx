"use client";
import { DoenloadSectionType } from "@/types/driver";
import { Locale } from "@/types/home";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

export const DownloadSeciton: React.FC<DoenloadSectionType> = (props) => {
  const { data, dataSecond, locale, fileUrl, t } = props;
  const pathname = usePathname();
  
  return (
    <section className="pb-[136px] lg:p-0 z-20 -mt-22">
      <div
        className={`container ${
          pathname === "/driver/apply" ? "lg:pb-[100px]" : "lg:pb-[200px]"
        } lg:pt-[80px] pt-[36px]`}
      >
        <div className="mb-10">
          <h1
            data-aos="fade-right"
            data-aos-duration="500"
            className="text-[24px] font-medium text-Dark_background lg:text-[36px] lg:max-w-[860px] mx-auto text-center lg:leading-[130%]"
          >
            {t("downloadTitle")}
          </h1>
        </div>

        <div className="flex flex-col gap-y-5 lg:flex-row lg:gap-x-5 lg:items-center lg:justify-between">
          {data?.map((item: any, idx: number) => (
            <div
              key={idx}
              data-aos="fade-right"
              data-aos-duration="500"
              className="bg-Light_background w-full rounded-[20px] p-5 md:flex md:gap-x-10 md:items-center"
            >
              <Image
                width={170}
                height={170}
                className="mx-auto"
                src={fileUrl + item?.picture_url}
                alt=""
              />
              <div className="text-center md:text-start">
                <h3 className="text-[24px] text-Dark_background mx-auto pb-1 pt-5 md:p-0 lg:pb-2">
                  {item?.title ? item?.title[locale as Locale] : ""}
                </h3>
                <p
                  dangerouslySetInnerHTML={{
                    __html: item?.description
                      ? item?.description[locale as Locale]
                      : "",
                  }}
                  className="text-[18px] font-light mx-auto text-Bodytext_color w-[265px] md:w-full md:max-w-[600px]"
                ></p>
              </div>
            </div>
          ))}

          {dataSecond?.map((item: any, idx: number) => (
            <div
              key={idx}
              data-aos="fade-left"
              data-aos-duration="500"
              className="bg-Light_background w-full rounded-[20px] p-5 md:flex md:gap-x-10 md:items-center"
            >
              <Image
                width={170}
                height={170}
                className="mx-auto"
                src={fileUrl + item?.picture_url}
                alt=""
              />
              <div className="text-center md:text-start">
                <h3 className="text-[24px] text-Dark_background mx-auto pb-1 pt-5 md:p-0">
                  {item?.title ? item?.title[locale as Locale] : ""}
                </h3>
                <p
                  dangerouslySetInnerHTML={{
                    __html: item?.description
                      ? item?.description[locale as Locale]
                      : "",
                  }}
                  className="text-[18px] font-light mx-auto text-Bodytext_color w-[265px] md:w-full md:max-w-[600px]"
                ></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

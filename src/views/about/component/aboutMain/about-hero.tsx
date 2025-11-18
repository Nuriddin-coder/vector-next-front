"use client";
import { ComponentType, Locale } from "@/types/home";
import Image from "next/image";
import React from "react";

export const AboutHero: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl } = props;

  return (
    <>
      {data?.map((item) => {
        return (
          <div
            className="w-full relative overflow-hidden"
            style={{
              backgroundImage: `url(${fileUrl + item?.picture_url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              width: "100%",
              height: "100%",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>

            {/* Content */}
            <div className="relative z-10 flex items-center px-5 lg:pl-[100px] bigDesktop:pl-[295px] h-full lg:pb-[100px] lg:pt-[40px] py-[80px]">
              <div className="w-full">
                <h1 className="text-white lg:max-w-[547px] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-medium mb-4">
                  {item?.title[locale as Locale]}
                </h1>

                <p
                  className="text-white text-[16px] font-light max-w-[1200px]"
                  dangerouslySetInnerHTML={{
                    __html: item?.description[locale as Locale],
                  }}
                ></p>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

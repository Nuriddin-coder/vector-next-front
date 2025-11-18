"use client";
import React, { useEffect } from "react";
import { ComponentType, Locale } from "@/types/home";

import { Link, scrollToTop } from "@/components/index";
import { BsArrowRight } from "react-icons/bs";
import Image from "next/image";
import AOS from "aos";

export const ComponentSectionSecond: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl } = props;

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {data?.map((item) => {
        return (
          <div
            key={item?.id}
            className="bg-[#F4F4FA] py-[120px] max-md:py-[39px]"
          >
            <div className="container lg:px-[50px] flex  justify-between items-center max-lg:flex-col gap-[120px] max-lg:gap-[10px]">
              {/* Text Section */}
              <div className="w-full lg:w-1/2 mb-[30px] lg:mb-0 flex flex-col items-center lg:items-start text-center lg:text-left max-w-full">
                <h1
                  data-aos="fade-right"
                  data-aos-duration="500"
                  className="heading font-bold leading-6 w-full max-w-[400px] lg:max-w-[474px] mb-4"
                >
                  {item?.title[locale as Locale]}
                </h1>
                <p
                  data-aos="fade-right"
                  data-aos-duration="800"
                  className="paragraph bg-transparent font-[400] leading-[22px] mt-[18px] mb-[24px] max-w-[510px] max-md:leading-[22px] max-md:text-center max-md:mx-auto"
                  dangerouslySetInnerHTML={{
                    __html: item?.description[locale as Locale],
                  }}
                ></p>
                <div
                  data-aos="fade-right"
                  data-aos-duration="800"
                  className="flex flex-col lg:flex-row gap-[25px] items-center lg:items-start w-full"
                >
                  {item?.btn_link && (
                    <Link href={item?.btn_link} onClick={scrollToTop}>
                      <button className="button whitespace-nowrap">
                        {item?.btn_text[locale as Locale]}
                      </button>
                    </Link>
                  )}
                  {item?.btn2_link && (
                    <Link
                      onClick={scrollToTop}
                      href={item?.btn2_link}
                      className="flex items-center gap-[8px] mt-3"
                    >
                      <p className="paragraph font-[700] leading-[22px] whitespace-nowrap">
                        {item?.btn2_text[locale as Locale]}
                      </p>
                      <BsArrowRight className="text-[22px]" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Image Section */}
              <Image
                data-aos="zoom-in"
                data-aos-duration="1000"
                src={fileUrl + item?.picture_url}
                width={600}
                height={400}
                loading="lazy"
                alt="homeImg"
                className="overflow-hidden rounded-[16px] mb-8 lg:mb-0"
              />
            </div>
          </div>
        );
      })}
    </>
  );
};

"use client";
import { ComponentType, Locale } from "@/types/home";
import Image from "next/image";
import React, { useEffect } from "react";
import { Link, scrollToTop } from "@/components/index";
import { BsArrowRight } from "react-icons/bs";
import AOS from "aos";

export const ComponentSectionFirst: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl } = props;

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {data?.map((item, idx) => (
        <div
          key={item?.id || idx}
          className="container lg:px-[50px] py-[120px] max-md:py-[39px] flex justify-between items-center max-lg:flex-col gap-[120px] max-lg:gap-[10px]"
        >
          <Image
            data-aos="zoom-in"
            data-aos-duration="1000"
            src={fileUrl + item?.picture_url}
            width={600}
            height={400}
            // loading="lazy"
            priority
            alt="homeImg"
            className="rounded-[16px] mb-8 lg:mb-0"
          />
          <div className="max-lg:text-center max-sm:text-center mt-[30px] lg:mt-0">
            <h1
              data-aos="fade-right"
              data-aos-duration="500"
              className="heading font-bold leading-6"
            >
              {item?.title[locale as Locale]}
            </h1>
            <p
              data-aos="fade-right"
              data-aos-duration="800"
              className="paragraph font-[400] leading-[22px] mt-[18px] mb-[24px] max-w-[510px] max-md:leading-[18px] max-md:text-center max-md:mx-auto"
              dangerouslySetInnerHTML={{
                __html: item?.description[locale as Locale],
              }}
            />
            <div
              data-aos="fade-right"
              data-aos-duration="1000"
              className="flex justify-start gap-5 items-center max-lg:flex-col max-lg:gap-[16px] max-lg:items-center max-md:items-center"
            >
              {item?.btn_link && (
                <Link prefetch href={item?.btn_link} onClick={scrollToTop}>
                  <button className="button">
                    {item?.btn_text[locale as Locale]}
                  </button>
                </Link>
              )}
              {item?.btn2_link && (
                <Link
                  prefetch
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
        </div>
      ))}
    </>
  );
};

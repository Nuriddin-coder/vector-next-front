"use client";
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

import { Link } from "@/components/index";

interface SwperSecondaryProps {
  data: any;
  locale: string;
  fileUrl: string | undefined;
  swiperRef: React.MutableRefObject<any>;
  t: any;
}

export const SwiperSecondary: React.FC<SwperSecondaryProps> = (props) => {
  const { data, locale, fileUrl, swiperRef, t } = props;

  useEffect(() => {
    const swiperEl = document.querySelector(".rider-comments-swiper-container");
    if (!swiperEl) return;
    let canScroll = true;
    let scrollDirection: string | null = null;
    const handleWheel = (e: any) => {
      if (!swiperRef.current) return;
      const swiper = swiperRef.current;
      const isAtBeginning = swiper.isBeginning;
      const isAtEnd = swiper.isEnd;
      if (!canScroll) {
        if (
          (e.deltaY > 0 && scrollDirection === "next") ||
          (e.deltaY < 0 && scrollDirection === "prev")
        ) {
          if ((e.deltaY < 0 && isAtBeginning) || (e.deltaY > 0 && isAtEnd)) {
            // Let page scroll
            return;
          }
          e.preventDefault();
        }
        return;
      }
      if ((e.deltaY < 0 && isAtBeginning) || (e.deltaY > 0 && isAtEnd)) {
        // Let page scroll
        return;
      }
      e.preventDefault();
      canScroll = false;
      if (e.deltaY > 0) {
        swiper.slideNext();
        scrollDirection = "next";
      } else if (e.deltaY < 0) {
        swiper.slidePrev();
        scrollDirection = "prev";
      }
      setTimeout(() => {
        canScroll = true;
        scrollDirection = null;
      }, 400);
    };
    swiperEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => swiperEl.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div>
      <div className="mb-[-470px] max-md:mb-[-340px]"></div>
      <Swiper
        slidesPerView={1}
        // mousewheel prop removed, using custom handler
        cssMode={true}
        pagination={true}
        navigation={{
          prevEl: ".prevarrow",
          nextEl: ".nextarrow",
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Navigation, Pagination]}
        className="mySwiper h-[750px] max-md:max-h-[650px] rider-swiper-bg-container"
      >
        {data.map((item: any) => (
          <SwiperSlide key={item.id}>
            <div className="container flex justify-between items-start px-[120px] pt-[40px] gap-[50px] max-lg:px-[70px] max-md:px-[15px] max-md:pt-[35px] max-md:flex-col max-md:justify-center max-md:items-center max-md:text-center">
              <h1
                data-aos="fade-right"
                data-aos-duration="700"
                className="heading font-bold leading-none mt-[470px] max-md:mt-0"
              >
                {t("ridermain.swiper2.header")}
              </h1>

              {/* Right image (desktop) */}
              <div
                data-aos="zoom-in"
                data-aos-duration="700"
                style={{
                  backgroundImage: `url("${fileUrl + item?.picture_url}")`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                }}
                className="max-w-[420px] w-full h-[580px] max-md:hidden"
              >
                {/* <div className="bgImgPhone ml-[-12px] mt-[-5px]" /> */}
              </div>

              {/* Text block */}
              <div className="mt-[450px] max-md:mt-0 max-md:text-center">
                <p
                  data-aos="fade-right"
                  data-aos-duration="900"
                  className="heading font-bold leading-none"
                >
                  {item?.title[locale]}
                </p>
                <p
                  data-aos="fade-right"
                  data-aos-duration="1100"
                  className="paragraph font-[400] leading-[22px] mt-[16px] mb-[24px] max-w-[664px]"
                  dangerouslySetInnerHTML={{
                    __html: item?.description[locale],
                  }}
                ></p>
                <div className="flex items-center gap-[9px] max-md:justify-center">
                  <Link
                    href={item?.btn_link}
                    data-aos="fade-right"
                    data-aos-duration="1300"
                    className="text-[14px] font-[700] leading-[8px] text-[var(--purple)] cursor-pointer underline"
                  >
                    {/* {item?.btn_text[locale]} */}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Swiper Navigation Arrows */}
      <div
        data-aos="zoom-in"
        data-aos-duration="700"
        className="flex justify-center items-center gap-[90px] container relative top-[-35px] z-10"
      >
        <div className="bg-[#2B1B810D] w-[32px] h-[32px] rounded-full flex justify-center items-center prevarrow cursor-pointer">
          <BsArrowLeft />
        </div>
        <div className="bg-[#2B1B810D] w-[32px] h-[32px] rounded-full flex justify-center items-center nextarrow cursor-pointer">
          <BsArrowRight />
        </div>
      </div>
    </div>
  );
};

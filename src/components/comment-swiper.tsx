"use client";
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

interface CommentSwiperProps {
  data: any;
  locale: string;
  fileUrl: string | undefined;
  swiperRef: any;
}

export const CommentSwiper: React.FC<CommentSwiperProps> = (props) => {
  const { data, locale, fileUrl, swiperRef } = props;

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
    <div className="bg-[#D1FFF7] py-[80px] max-lg:py-[45px] max-md:py-[24px]">
      <div className="container">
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
          className="mySwiper w-full h-full flex justify-center items-center rider-comments-swiper-container"
        >
          {data?.map((item: any) => (
            <SwiperSlide key={item?.id}>
              <div className="container flex flex-col items-center px-[120px] max-lg:px-[70px] max-md:px-[15px]">
                <img
                  data-aos="zoom-in"
                  data-aos-duration="700"
                  loading="lazy"
                  src={fileUrl + item?.picture_url}
                  alt="carsTrafik"
                  className="w-[128px] h-[128px] rounded-full"
                />
                <p
                  data-aos="fade-right"
                  data-aos-duration="700"
                  className="heading font-[400] leading-none text-center mt-[24px] mb-[24px]"
                >
                  {item?.title[locale]}
                </p>
                <p
                  data-aos="fade-right"
                  data-aos-duration="900"
                  className="paragraph font-[400] leading-[20px] mt-[8px] mb-[44px]"
                  dangerouslySetInnerHTML={{
                    __html: item?.description[locale],
                  }}
                ></p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="flex justify-center items-center gap-[90px] container relative top-[-35px] z-10">
          <div
            data-aos="zoom-in"
            data-aos-duration="700"
            className="bg-[#2B1B810D] w-[32px] h-[32px] rounded-full flex justify-center items-center prevarrow cursor-pointer "
          >
            <BsArrowLeft />
          </div>
          <div
            data-aos="zoom-in"
            data-aos-duration="700"
            className="bg-[#2B1B810D] w-[32px] h-[32px] rounded-full flex justify-center items-center nextarrow cursor-pointer"
          >
            <BsArrowRight />
          </div>
        </div>
      </div>
    </div>
  );
};

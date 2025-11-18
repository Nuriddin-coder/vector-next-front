"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import AOS from "aos";
import { useTranslations } from "next-intl";
import { Link, scrollToTop } from "@/components";
import { data } from "@/data/business";
import Image from "next/image";

interface BusinessSwiperType {
  locale: string;
  businessSwiperData: any;
  fileUrl: string | undefined;
}

export const BusinessSwiper: React.FC<BusinessSwiperType> = (props) => {
  const { locale, businessSwiperData, fileUrl } = props;
  const t = useTranslations();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);

  useEffect(() => {
    const computeSlidesPerView = () => {
      if (typeof window === "undefined") return 1;
      const width = window.innerWidth;
      if (width >= 1024) return 4;
      if (width >= 768) return 3;
      if (width >= 480) return 2;
      return 1;
    };

    const update = () => setSlidesPerView(computeSlidesPerView());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const isEnd =
    currentSlideIndex >= (businessSwiperData?.length || 0) - slidesPerView;

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="mt-12 mb-14">
      <div className="w-full h-120 flex flex-col justify-center items-center px-4 md:px-6 lg:px-0">
        <Swiper
          onSlideChange={(swiper) => setCurrentSlideIndex(swiper.activeIndex)}
          onSwiper={(swiper) => setCurrentSlideIndex(swiper.activeIndex)}
          cssMode={true}
          mousewheel={true}
          keyboard={true}
          centeredSlides={false}
          freeMode={true}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 10 },
            480: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
              centeredSlides: false,
              initialSlide: 0,
            },
          }}
          navigation={{ prevEl: ".prevarrow", nextEl: ".nextarrow" }}
          modules={[Navigation]}
          className="mySwiper w-full"
        >
          {businessSwiperData?.map((item: any) => {
            return (
              <SwiperSlide key={item.id} className={`min-w-72`}>
                <div
                  className={`flex-col h-[370px] bg-[#252525] lg:h-[360px] w-[100%] transition-transform duration-400 ease-in-out rounded-[16px] flex items-center justify-between px-4 py-2 shadow-md`}
                >
                  <div className="flex flex-col items-center">
                    {" "}
                    <Image
                      width={150}
                      height={150}
                      src={fileUrl + item?.picture_url}
                      alt={t(`businessmain.swiper.list.${item.key}.name`)}
                      className="w-full object-cover h-[200px] rounded-[36px]"
                    />
                    <h1 className="heading lg:font-bold text-white text-[20px]">
                      {item?.name[locale]}
                    </h1>
                  </div>
                  <Link
                    onClick={scrollToTop}
                    href={`${item?.link}?service_id=${item?.id}`}
                    className="absolute bg-white text-black bottom-9 z-50 font-bold rounded-[24px] py-2 w-full max-w-[200px] lg:max-w-[180px] mx-auto text-center"
                  >
                    <span className="block">{t(`main.swiper.more`)}</span>
                  </Link>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <div className="flex items-center justify-center lg:ml-[40px] lg:pr-[80px] mt-6 w-full gap-6">
        <div
          className={`prevarrow text-xl ${
            currentSlideIndex === 0
              ? "text-gray-300 bg-white"
              : "bg-white text-black"
          } cursor-pointer p-3 rounded-full`}
        >
          <FaArrowLeft />
        </div>
        <div
          className={`nextarrow text-xl ${
            isEnd ? "text-gray-300 bg-white" : "bg-white text-black"
          } cursor-pointer p-3 rounded-full transition`}
        >
          <FaArrowRight />
        </div>
      </div>
    </div>
  );
};

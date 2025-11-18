'use client'
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/mousewheel";
import { Navigation } from "swiper/modules";

/// Icon's :
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import { Link, ParametrModal } from "@/components";
import { hoc } from "@/utils";
import { useMainSwiperProps } from "@/hooks/useMainSwiperProps";

// interface MainSwiperType {
//   data: any;
//   locale: string;
//   fileUrl: string | undefined;
//   loading?: boolean;
//   scrollToTop: () => void;
//   t: any;
//   currentSlideIndex: number;
//   setCurrentSlideIndex: React.Dispatch<React.SetStateAction<number>>;
//   mainSwiperRef: any;
//   modalSwiperRef: any;
//   setSelectedItem: React.Dispatch<React.SetStateAction<any>>;
//   setCurrentSlideIndexModal: React.Dispatch<React.SetStateAction<number>>;
//   currentSlideIndexModal: number;
//   selectedItem: any;
//   isEnd: any;
//   setParamModalData: React.Dispatch<React.SetStateAction<any>>;
//   setIsParamModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   paramModalData: any;
//   isParamModalOpen: boolean;
// }

export const MainSwiper = hoc(useMainSwiperProps, (props) => {
  const {
    t,
    locale,
    fileUrl,
    scrollToTop,
    selectedItem,
    setSelectedItem,
    data,
    mainSwiperRef,
    setCurrentSlideIndex,
    currentSlideIndex,
    modalSwiperRef,
    isEnd,
    currentSlideIndexModal,
    setCurrentSlideIndexModal,
    setParamModalData,
    setIsParamModalOpen,
    isParamModalOpen,
    paramModalData,
  } = props;

  return (
    <div className="mt-12">
      <div className="container flex flex-col justify-between items-start px-10 max-lg:px-6 max-md:px-4 mb-10 max-md:flex-col">
        <h1
          data-aos="fade-right"
          data-aos-duration="700"
          className="heading font-bold leading-tight text-center mx-auto"
        >
          {t("main.swiper.text")}
        </h1>
      </div>
      <div className="w-full h-100 flex flex-col justify-center items-center px-4 md:px-6 lg:px-0">
        <Swiper
          onSlideChange={(swiper) => setCurrentSlideIndex(swiper.activeIndex)}
          onSwiper={(swiper) => {
            setCurrentSlideIndex(swiper.activeIndex);
            mainSwiperRef.current = swiper;
          }}
          cssMode={false}
          // mousewheel prop removed
          centeredSlides={false}
          keyboard={true}
          freeMode={false}
          speed={600}
          slidesPerGroup={1}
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
          className="w-full h-70 main-swiper-container"
        >
          {data?.map((item: any) => {
            return (
              <SwiperSlide key={item.id}>
                <div
                  className={`flex-col h-full w-full transition-transform  ease-in-out rounded-[16px] flex items-center justify-between py-3 px-4 border-1 border-gray-300`}
                >
                  <div className="flex flex-col items-center">
                    <h1 className="text-lg font-semibold">
                      {item?.name[locale] || ""}
                    </h1>
                    <Image
                      loading="lazy"
                      src={fileUrl + item?.picture_url}
                      alt="carsTrafik"
                      className="object-cover rounded-md"
                      width={288}
                      height={160}
                    />
                  </div>

                  {/* <p className="py-2 text-[15px] leading-[18px] text-center text-gray-500">
                    {item?.description[locale] || ""}
                  </p>   */}
                  {item?.children?.length ? (
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="cursor-pointer mt-2 bg-white min-w-[120px] mb-[10px] font-[700] px-3 py-2 border border-prm rounded-3xl transition duration-700 text-prm"
                    >
                      {t(`main.swiper.more`)}
                    </button>
                  ) : (
                    <Link
                      href="/rider/getride"
                      onClick={scrollToTop}
                      className="cursor-pointer bg-prm font-bold mb-[10px] min-w-[120px] text-center text-[15px] px-3 py-2 border border-gray-500 rounded-3xl mt-2 transition duration-300 text-white"
                    >
                      {t(`main.swiper.book`)}
                    </Link>
                  )}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/*  Next and Prev Btns */}
      <div className="flex items-center w-full justify-center gap-6 mt-[40px] pb-[40px]">
        <div
          className={`prevarrow text-xl ${
            currentSlideIndex === 0
              ? "text-[var(--purple)]"
              : "bg-[var(--purple)] text-white"
          } cursor-pointer p-3 rounded-full`}
        >
          <FaArrowLeft />
        </div>
        <div
          className={`nextarrow text-xl ${
            isEnd ? "text-[var(--purple)]" : "bg-[var(--purple)] text-white"
          } cursor-pointer p-3 rounded-full hover:bg-opacity-80 transition`}
        >
          <FaArrowRight />
        </div>
      </div>

      {selectedItem && (
        <>
          <div
            onClick={() => setSelectedItem(null)}
            className="fixed top-0 z-50 left-0 w-full h-full bg-[#0000003f] bg-opacity-50 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-6 max-md:p-5 rounded-[56px] z-99 shadow-lg text-center"
            >
              <div className="flex items-center justify-between max-w-[400px] max-md:max-w-[300px]">
                <div
                  className={`prevarrow text-xl ${
                    currentSlideIndexModal === 0
                      ? "text-[var(--purple)]"
                      : "bg-[var(--purple)] text-white"
                  } cursor-pointer p-2 rounded-full`}
                >
                  <GoArrowLeft strokeWidth={1} />
                </div>
                <Swiper
                  onSlideChange={(swiper) =>
                    setCurrentSlideIndexModal(swiper.activeIndex)
                  }
                  onSwiper={(swiper) => {
                    setCurrentSlideIndexModal(swiper.activeIndex);
                    modalSwiperRef.current = swiper;
                  }}
                  cssMode={false}
                  // mousewheel prop removed
                  freeMode={false}
                  loop={false}
                  speed={600}
                  slidesPerGroup={1}
                  navigation={{ prevEl: ".prevarrow", nextEl: ".nextarrow" }}
                  modules={[Navigation]}
                  className="modal-swiper-container"
                >
                  {selectedItem?.children?.map((otherItem: any) => {
                    return (
                      <SwiperSlide key={otherItem.id}>
                        <div className="flex flex-col max-w-80">
                          {/* Only show nameOther if NOT VIP */}
                          <h2 className="text-[20px] pb-5 md:text-[22px] font-semibold">
                            {otherItem?.name[locale] || ""}
                          </h2>
                          <div className="max-w-full max-h-50 max-md:max-h-30 overflow-hidden flex justify-center items-center">
                            <Image
                              loading="lazy"
                              src={fileUrl + otherItem?.picture_url}
                              alt="imgtarif"
                              width={300}
                              height={200}
                              className="max-w-75 pb-4 md:p-0 max-h-74 max-md:max-h-45 max-md:max-w-70 object-cover mt-2"
                            />
                          </div>
                          {otherItem?.parent_id !==
                            "aca85871-c0a0-4e38-b476-2f42e1e9b54d" && (
                            <div
                              className={`${
                                otherItem?.parameters?.length > 4
                                  ? "grid grid-cols-2 gap-x-[80px] py-3 w-full text-start"
                                  : otherItem?.parameters?.length > 3
                                  ? "grid pt-4 md:grid-cols-2 text-start gap-x-3 pl-2 pb-4"
                                  : otherItem?.parameters?.length === 1
                                  ? "text-center md:pb-4 pt-4 pb-3 md:pt-0"
                                  : "text-start my-4"
                              }`}
                            >
                              {otherItem?.parameters?.map((param: any) => {
                                return (
                                  <>
                                    <p className="text-[13px] whitespace-nowrap pt-1">
                                      {param[locale] || ""}
                                    </p>
                                  </>
                                );
                              })}
                            </div>
                          )}
                          {otherItem?.parent_id ===
                            "aca85871-c0a0-4e38-b476-2f42e1e9b54d" && (
                            <button
                              onClick={() => {
                                setParamModalData(otherItem);
                                setIsParamModalOpen(true);
                              }}
                              className="cursor-pointer  text-prm border-b border-prm w-full max-w-[90px] my-5 leading-none pb-[2px]"
                            >
                              {t("parametrs")}
                            </button>
                          )}

                          <Link
                            href="/driver/apply"
                            onClick={scrollToTop}
                            className="cursor-pointer bg-prm text-white font-bold w-full max-w-[120px] mx-auto text-center text-[15px] px-3 py-2 border border-gray-500 rounded-3xl transition duration-300"
                          >
                            {t("main.swiper.book")}
                          </Link>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
                <div
                  className={`nextarrow text-xl ${
                    currentSlideIndexModal ===
                    selectedItem?.children?.length - 1
                      ? "text-[var(--purple)]"
                      : "bg-[var(--purple)] text-white"
                  } cursor-pointer p-2 rounded-full hover:bg-opacity-80 transition`}
                >
                  <GoArrowRight strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      <ParametrModal
        open={isParamModalOpen}
        setOpen={setIsParamModalOpen}
        parametrs={paramModalData}
        locale={locale}
        t={t}
      />
    </div>
  );
});

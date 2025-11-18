"use client";
import React, { useState, useEffect } from "react";
import AOS from "aos";
import { CheckVerifyBlueIcon } from "../../../assets/icons/check-verify-blue-icon";
import { CarsRightIcon } from "../../../assets/icons/cars-right-icon";
import { CarsLeftIcon } from "../../../assets/icons/cars-left-icon";

interface MainPageSwiperProps {
  data?: any[];
  locale?: string;
  fileUrl?: string;
  t?: any;
}

// Static component for initial state
export const MainPageStatic: React.FC<MainPageSwiperProps> = ({
  data = [],
  locale = "en",
  fileUrl = "",
  t,
}) => {
  const currentItem = data?.[0] || null;
  const currentChildItem = currentItem?.children?.[0] || null;

  useEffect(() => {
    AOS.init();
  }, []);

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto bg-transparent mt-12 mb-12">
      <div>
        <div className="bg-white lg:flex lg:gap-x-8 lg:pr-8 lg:pl-12 items-start justify-between rounded-[20px] p-6 shadow-lg">
          <div
            data-aos="fade-right"
            data-aos-duration="500"
            className="w-full max-w-[800px] lg:pt-4"
          >
            {/* Title */}
            <h2 className="font-bold max-w-[700px] mb-4 lg:mb-6 mt-4 text-[20px] lg:text-[28px] leading-[140%] text-gray-900">
              {currentItem?.title?.[locale] || currentItem?.name?.[locale]}
            </h2>

            {/* Description */}
            <p className="text-gray-700 lg:text-[18px] text-[16px] leading-relaxed mb-6">
              {currentItem?.description?.[locale] ||
                "Vector Intercity service description"}
            </p>

            {/* Button */}
            <button className="bg-[#3d1bba] text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-[#2a1380] transition-all duration-300 cursor-pointer">
              {currentItem?.btn_text?.[locale] || "Buyurtma"}
            </button>
          </div>

          {/* Static image */}
          <div data-aos="fade-left" data-aos-duration="500" className="w-[40%]">
            <div className="rounded-[16px] w-[310px] sm:w-[450px] sm:mb-5">
              <div className="relative overflow-hidden mx-auto">
                <div className="relative">
                  <div className="transition-all w-full duration-400 ease-in-out">
                    {currentChildItem?.picture_url ? (
                      <img
                        src={fileUrl + currentChildItem?.picture_url}
                        alt={
                          currentChildItem?.name?.[locale] ||
                          currentItem?.name?.[locale] ||
                          "Vehicle"
                        }
                        className="w-full object-cover bg-transparent h-[210px] sm:h-[300px] rounded-t-[16px]"
                      />
                    ) : currentItem?.picture_url ? (
                      <img
                        src={fileUrl + currentItem?.picture_url}
                        alt={currentItem?.name?.[locale] || "Vehicle"}
                        className="w-full object-cover bg-transparent h-[210px] sm:h-[300px] rounded-t-[16px]"
                      />
                    ) : (
                      <div className="w-full h-[210px] sm:h-[300px] rounded-t-[16px] bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500">No image</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Swiper component
export const MainPageSwiper: React.FC<MainPageSwiperProps> = ({
  data = [],
  locale = "en",
  fileUrl = "",
  t,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentChildIndex, setCurrentChildIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    AOS.init();
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
    setCurrentChildIndex(0);
  }, [data]);

  useEffect(() => {
    setFade(false);
    const timeout = setTimeout(() => {
      setFade(true);
    }, 200);
    return () => clearTimeout(timeout);
  }, [currentIndex, currentChildIndex]);

  const currentItem = data?.[currentIndex] || null;
  const caruselData = currentItem?.children || [];
  const currentChildItem = caruselData?.[currentChildIndex] || null;

  const nextSlide = () => {
    if (currentChildIndex < caruselData?.length - 1) {
      setCurrentChildIndex(currentChildIndex + 1);
    } else if (currentIndex < data?.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentChildIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentChildIndex > 0) {
      setCurrentChildIndex(currentChildIndex - 1);
    } else if (currentIndex > 0) {
      const prevItem = data[currentIndex - 1];
      setCurrentIndex(currentIndex - 1);
      setCurrentChildIndex(prevItem.children?.length - 1 || 0);
    }
  };

  const goToSlide = (index: number) => {
    if (index !== currentChildIndex) {
      setCurrentChildIndex(index);
    }
  };

  // Treat items without children as having a single slide
  const childrenCount =
    caruselData && caruselData.length > 0 ? caruselData.length : 1;
  const isAtLastSlide =
    currentIndex === data?.length - 1 &&
    currentChildIndex === childrenCount - 1;
  const isAtFirstSlide = currentIndex === 0 && currentChildIndex === 0;

  // Parse description if it's HTML
  const description = currentItem?.description?.[locale] || "";
  let validParagraphs: any[] = [];

  if (typeof window !== "undefined") {
    const parser = new DOMParser();
    const doc = parser.parseFromString(description, "text/html");
    const paragraphs = Array.from(doc.getElementsByTagName("p"));
    validParagraphs = paragraphs.filter(
      (p: any) => p.textContent.trim().length > 0
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto bg-transparent my-12">
      <div>
        <div className="bg-white lg:flex lg:gap-x-8 lg:pr-8 lg:pl-12 items-start justify-between rounded-[20px] p-6">
          <div className="flex flex-col justify-between h-full">
            <div
              data-aos="fade-right"
              data-aos-duration="500"
              className="w-full max-w-[600px] lg:pt-8"
            >
              {/* Title */}
              <h2 className="font-bold max-w-[700px] h-[75px] md:mb-4 lg:mb-2 mt-4 text-[20px] lg:text-[28px] leading-[140%] text-gray-900">
                {currentItem?.title?.[locale] || currentItem?.name?.[locale]}
              </h2>

              {/* Bullet points */}
              {validParagraphs?.map((p, index) => {
                return (
                  <span key={index} className="flex items-start mb-3">
                    {/* <span className="mr-2 mt-[4px]">
                    <CheckVerifyBlueIcon />
                  </span> */}
                    <span className="text-gray-700 bg-red-400 md:h-[200px] lg:text-[18px] text-[16px] leading-relaxed">
                      {p.textContent}
                    </span>
                  </span>
                );
              })}

              {/* Fallback if no valid paragraphs */}
              {validParagraphs?.length === 0 &&
                currentItem?.description?.[locale] && (
                  <span className="flex items-start mb-3">
                    {/* <span className="mr-2 mt-[4px]">
                    <CheckVerifyBlueIcon />
                  </span> */}
                    <span className="text-gray-700 lg:text-[18px] text-[16px] bg-red-400 h-[300px] leading-relaxed">
                      {currentItem.description[locale]}
                    </span>
                  </span>
                )}
            </div>

            {/* Bottom navigation for desktop */}
            {(data?.length > 1 || caruselData?.length > 1) && (
              <div className="hidden md:flex items-center w-full gap-8">
                <button
                  type="button"
                  onClick={prevSlide}
                  disabled={isAtFirstSlide}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isAtFirstSlide
                      ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                      : "bg-white border-2 border-[#121212] cursor-pointer"
                  }`}
                  style={{ pointerEvents: isAtFirstSlide ? "none" : "auto" }}
                >
                  <CarsLeftIcon currentIndex={isAtFirstSlide} />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={isAtLastSlide}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isAtLastSlide
                      ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                      : "bg-white border-2 border-[#121212] cursor-pointer"
                  }`}
                  style={{ pointerEvents: isAtLastSlide ? "none" : "auto" }}
                >
                  <CarsRightIcon currentIndex={isAtLastSlide} />
                </button>
              </div>
            )}
          </div>

          {/* Vehicle image */}
          <div data-aos="fade-left" data-aos-duration="500" className="w-[40%]">
            <div className="rounded-[16px] w-[310px] sm:w-[450px] sm:mb-6">
              <div className="relative overflow-hidden mx-auto">
                <div className="relative">
                  {/* Vehicle image */}
                  <div className="transition-all w-full duration-400 ease-in-out">
                    {currentChildItem?.picture_url ? (
                      <img
                        src={fileUrl + currentChildItem?.picture_url}
                        alt={
                          currentChildItem?.name?.[locale] ||
                          currentItem?.name?.[locale] ||
                          "Vehicle"
                        }
                        className="w-full object-cover bg-transparent rounded-t-[16px]"
                      />
                    ) : currentItem?.picture_url ? (
                      <img
                        src={fileUrl + currentItem?.picture_url}
                        alt={currentItem?.name?.[locale] || "Vehicle"}
                        className="w-full object-cover bg-transparent rounded-t-[16px]"
                      />
                    ) : (
                      <div className="w-full rounded-t-[16px] bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500">No image</span>
                      </div>
                    )}
                  </div>

                  {/* Dot indicators */}
                  {caruselData?.length > 1 && (
                    <div className="flex justify-center absolute -bottom-4 left-0 right-0 space-x-1.5 mb-6">
                      {caruselData?.map((_: any, index: number) => (
                        <button
                          key={index}
                          onClick={() => goToSlide(index)}
                          className={`w-1 h-1 transition-all duration-300 ${
                            index === currentChildIndex
                              ? "bg-[#3d1bba] w-5 rounded-[20px]"
                              : "bg-gray-300 rounded-full hover:bg-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Navigation buttons for mobile */}
                {/* {(data?.length > 1 || caruselData?.length > 1) && (
                  <div className="w-full sm:hidden">
                    <div className="flex items-center justify-center gap-x-10 my-4">
                      <button
                        type="button"
                        onClick={prevSlide}
                        disabled={isAtFirstSlide}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                          isAtFirstSlide
                            ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                            : "bg-white border-2 border-[#121212] cursor-pointer"
                        }`}
                        style={{
                          pointerEvents: isAtFirstSlide ? "none" : "auto",
                        }}
                      >
                        <CarsLeftIcon currentIndex={isAtFirstSlide} />
                      </button>

                      <button
                        onClick={nextSlide}
                        disabled={isAtLastSlide}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                          isAtLastSlide
                            ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                            : "bg-white border-2 border-[#121212] cursor-pointer"
                        }`}
                        style={{
                          pointerEvents: isAtLastSlide ? "none" : "auto",
                        }}
                      >
                        <CarsRightIcon currentIndex={isAtLastSlide} />
                      </button>
                    </div>
                  </div>
                )} */}
              </div>
            </div>
          </div>

          {(data?.length > 1 || caruselData?.length > 1) && (
            <div className="md:hidden flex justify-center mt-4 items-center w-full gap-8">
              <button
                type="button"
                onClick={prevSlide}
                disabled={isAtFirstSlide}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isAtFirstSlide
                    ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                    : "bg-white border-2 border-[#121212] cursor-pointer"
                }`}
                style={{ pointerEvents: isAtFirstSlide ? "none" : "auto" }}
              >
                <CarsLeftIcon currentIndex={isAtFirstSlide} />
              </button>

              <button
                onClick={nextSlide}
                disabled={isAtLastSlide}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isAtLastSlide
                    ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                    : "bg-white border-2 border-[#121212] cursor-pointer"
                }`}
                style={{ pointerEvents: isAtLastSlide ? "none" : "auto" }}
              >
                <CarsRightIcon currentIndex={isAtLastSlide} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
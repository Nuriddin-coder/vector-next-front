import { CarsRightIcon } from "@/assets/icons/cars-right-icon";
import { CarsLeftIcon } from "@/assets/icons/cars-left-icon";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

interface CustomCoruselSectionProps {
  caruselData: any[];
  locale: string;
  fileUrl: string | undefined;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  currentIndex: number;
  disableNext?: boolean;
  disablePrev?: boolean;
}

export const CustomCoruselSection: React.FC<CustomCoruselSectionProps> = (
  props
) => {
  const {
    caruselData,
    locale,
    fileUrl,
    nextSlide,
    prevSlide,
    goToSlide,
    currentIndex,
    disableNext = false,
    disablePrev = false,
  } = props;
  const currentItem = caruselData?.[currentIndex];
  const [fade, setFade] = useState(true);
  const prevIndex = useRef(currentIndex);

  useEffect(() => {
    if (prevIndex.current !== currentIndex) {
      setFade(false);
      const timeout = setTimeout(() => {
        setFade(true);
        prevIndex.current = currentIndex;
      }, 200); // duration matches CSS
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  return (
    <div className="rounded-[16px] w-[310px] sm:w-[450px] sm:mb-6">
      {/* Main carousel container */}
      <div className="relative overflow-hidden mx-auto">
        {/* Main content area */}
        <div className="relative">
          {/* Vehicle image */}
          <div className="transition-all w-full duration-400 ease-in-out">
            {currentItem?.picture_url ? (
              <img
                src={fileUrl + currentItem?.picture_url || "/placeholder.svg"}
                alt={currentItem.title}
                className="w-full object-cover bg-transparent h-[210px] sm:h-[300px] rounded-t-[16px]"
              />
            ) : (
              "imgNotFound"
            )}
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center absolute -bottom-4 left-0 right-0 space-x-1.5 mb-6">
            {caruselData?.length > 1
              ? caruselData?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-1 h-1 transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-Primary_app w-5 rounded-[20px]"
                        : "bg-gray-300 rounded-full hover:bg-gray-300"
                    }`}
                  />
                ))
              : ""}
          </div>
        </div>

        {/* buttons for mobile */}
        <div className="w-full sm:hidden">
          <div className="flex items-center justify-center gap-x-10 my-4">
            {/* Left arrow */}
            <button
              type="button"
              onClick={prevSlide}
              disabled={disablePrev}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                disablePrev
                  ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                  : "bg-white border-2 border-[#121212] cursor-pointer"
              }`}
              style={{
                pointerEvents: disablePrev ? "none" : "auto",
              }}
            >
              <CarsLeftIcon currentIndex={disablePrev} />
            </button>

            {/* Right arrow */}
            <button
              onClick={nextSlide}
              disabled={disableNext}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                disableNext
                  ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                  : "bg-white border-2 border-[#121212] cursor-pointer"
              }`}
              style={{
                pointerEvents: disableNext ? "none" : "auto",
              }}
            >
              <CarsRightIcon currentIndex={disableNext} />
            </button>
          </div>

          <p
            className={`text-[14px] text-[#000] font-medium text-center transition-opacity duration-200 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
            dangerouslySetInnerHTML={{
              __html: currentItem?.description[locale],
            }}
          ></p>
        </div>

        {/* Bottom navigation */}

        <div
          className={`px-6 py-3 bg-Light_background ${
            caruselData?.length > 1
              ? "flex justify-between items-center"
              : "justify-center"
          }`}
        >
          {/* Debug info
            <div className="absolute top-2 left-2 text-xs text-gray-500 bg-white px-2 py-1 rounded">
              Slide: {currentIndex + 1}/{caruselData.length}
            </div> */}

          <div className="w-full">
            <div className="flex items-center justify-center gap-x-10 mb-4">
              {/* Left arrow */}
              <button
                type="button"
                onClick={prevSlide}
                disabled={disablePrev}
                className={`w-12 h-12 hidden rounded-full sm:flex items-center justify-center transition-all duration-200 ${
                  disablePrev
                    ? "bg-white border-2 border-gray-400 cursor-not-allowed opacity-50"
                    : "bg-white border-2 border-[#121212]  cursor-pointer"
                }`}
                style={{
                  pointerEvents: disablePrev ? "none" : "auto",
                }}
              >
                <CarsLeftIcon currentIndex={disablePrev} />
              </button>

              {/* Right arrow */}
              <button
                onClick={nextSlide}
                disabled={disableNext}
                className={`w-12 h-12 hidden rounded-full sm:flex items-center justify-center transition-all duration-200 ${
                  disableNext
                    ? "bg-white border-gray-400 border-2 cursor-not-allowed opacity-50"
                    : "bg-white border-2 border-[#121212] cursor-pointer"
                }`}
                style={{
                  pointerEvents: disableNext ? "none" : "auto",
                }}
              >
                <CarsRightIcon currentIndex={disableNext} />
              </button>
            </div>

            <p
              className={`text-[14px] text-[#000] font-medium text-center transition-opacity duration-200 ${
                fade ? "opacity-100" : "opacity-0"
              }`}
              dangerouslySetInnerHTML={{
                __html: currentItem?.description[locale],
              }}
            ></p>
          </div>
        </div>
      </div>
    </div>
  );
};

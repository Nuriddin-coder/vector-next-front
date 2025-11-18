"use client";
import { useState, useEffect } from "react";
import AOS from "aos";
import { CheckVerifyBlueIcon } from "../assets/icons/check-verify-blue-icon";
import { SmoothSlideBtns } from "./smooth-slide-btns";
import { CustomCoruselSection } from "@/views/business/component";

interface CustomVehicleProps {
  locale: string;
  fileUrl: string | undefined;
  dynamicData: any[];
  t?: any;
  vehicleNotifTitle?: string;
}

export const CustomVehicle: React.FC<CustomVehicleProps> = (props) => {
  const { locale, fileUrl, dynamicData, t } = props;

  const [currentVehicleIndex, setCurrentVehicleIndex] = useState(0);
  const [currentChildIndex, setCurrentChildIndex] = useState(0);

  useEffect(() => {
    setCurrentVehicleIndex(0);
    setCurrentChildIndex(0);
  }, [dynamicData]);

  const currentVehicle = dynamicData?.[currentVehicleIndex] || null;
  const caruselData = currentVehicle?.children || [];

  const description = currentVehicle?.description[locale] || "";
  const parser = new DOMParser();
  const doc = parser.parseFromString(description, "text/html");
  const paragraphs = Array.from(doc.getElementsByTagName("p"));
  const validParagraphs = paragraphs.filter(
    (p: any) => p.textContent.trim().length > 0
  );

  const draggbleBtn = (vehicleIndex: number) => {
    setCurrentVehicleIndex(vehicleIndex);
    setCurrentChildIndex(0);
  };

  const nextSlide = () => {
    if (currentChildIndex < caruselData?.length - 1) {
      setCurrentChildIndex(currentChildIndex + 1);
    } else if (currentVehicleIndex < dynamicData?.length - 1) {
      setCurrentVehicleIndex(currentVehicleIndex + 1);
      setCurrentChildIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentChildIndex > 0) {
      setCurrentChildIndex(currentChildIndex - 1);
    } else if (currentVehicleIndex > 0) {
      const prevVehicle = dynamicData[currentVehicleIndex - 1];
      setCurrentVehicleIndex(currentVehicleIndex - 1);
      setCurrentChildIndex(prevVehicle.children?.length - 1);
    }
  };

  const goToSlide = (index: number) => {
    if (index !== currentChildIndex) {
      setCurrentChildIndex(index);
    }
  };

  useEffect(() => {
    AOS.init();
  }, []);

  const isAtLastParentAndLastChild =
    currentVehicleIndex === dynamicData?.length - 1 &&
    currentChildIndex === caruselData?.length - 1;

  const isAtFirstParentAndFirstChild =
    currentVehicleIndex === 0 && currentChildIndex === 0;

  return (
    <div className="container mx-auto bg-transparent">
      <SmoothSlideBtns
        item={dynamicData?.map((vehicle) => ({
          id: vehicle?.name_id,
          name: vehicle?.name[locale],
        }))}
        setSelectedCategory={(category: number) => {
          const index = dynamicData?.findIndex(
            (vehicle) => vehicle?.name_id === category
          );
          if (index !== -1) draggbleBtn(index);
        }}
        selectedCategory={dynamicData?.[currentVehicleIndex]?.name_id}
        t={t}
        langForText=""
      />

      <div>
        <div className="bg-Light_background lg:flex lg:gap-x-5 lg:pr-5 lg:pl-10 items-start justify-between rounded-[20px] p-4">
          <div
            data-aos="fade-right"
            data-aos-duration="500"
            className="w-full max-w-[800px] lg:pt-4"
          >
            {/* Reliable choice section */}

            <p className="font-normal max-w-[700px] mb-2 lg:mb-3 mt-4 text-[18px] lg:text-[24px] leading-[140%]">
              {currentVehicle?.title[locale]}
            </p>

            {/* Bullet points */}
            {validParagraphs?.map((p, index) => {
              return (
                <span key={index} className="flex items-start mb-3">
                  <span className="mr-2 mt-[4px]">
                    <CheckVerifyBlueIcon />
                  </span>
                  <span className="text-Bodytext_color lg:text-[20px] text-[16px]">
                    {p.textContent}
                  </span>
                </span>
              );
            })}
          </div>

          {/* Vehicle image */}
          <div data-aos="fade-left" data-aos-duration="500" className="w-[40%]">
            <CustomCoruselSection
              caruselData={caruselData}
              locale={locale}
              fileUrl={fileUrl}
              nextSlide={nextSlide}
              prevSlide={prevSlide}
              goToSlide={goToSlide}
              currentIndex={currentChildIndex}
              disableNext={isAtLastParentAndLastChild}
              disablePrev={isAtFirstParentAndFirstChild}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

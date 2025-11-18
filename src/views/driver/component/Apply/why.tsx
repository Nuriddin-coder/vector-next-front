import { ComponentType, Locale } from "@/types/home";
import Image from "next/image";
import React from "react";

export const Why: React.FC<ComponentType> = (props) => {
  const { locale, data, fileUrl, t } = props;

  return (
    <div className="container py-12 max-md:mt-5 max-lg:px-[60px] max-md:px-[15px] max-md:flex max-md:flex-col max-md:items-center">
      <h3
        data-aos="fade-right"
        data-aos-duration="500"
        className="heading font-bold mb-[24px] text-center md:text-left"
      >
        {t("becomedriver.why.h2")}
      </h3>
      <div className="flex max-md:flex-col flex-wrap justify-center md:gap-x-[200px]">
        {data?.map((item, inx) => {
          return (
            <div
              key={inx}
              className="max-w-[416px] md:w-1/2 p-4 flex flex-col sm:items-center md:items-start max-md:items-center"
            >
              <div
                data-aos="zoom-in"
                data-aos-duration="800"
                className="w-[150px] h-[150px] rounded-full flex items-center justify-center"
              >
                <Image
                  priority
                  src={fileUrl + item?.picture_url}
                  alt="Pay Transparency"
                  width={100}
                  height={100}
                  className=" object-cover"
                />
              </div>
              <h4
                data-aos="fade-right"
                data-aos-duration="900"
                className="mt-[15px] heading font-bold text-center md:text-left"
              >
                {item?.title[locale as Locale]}
              </h4>
              <p
                data-aos="fade-right"
                data-aos-duration="1000"
                className="paragraph text-center md:text-left mt-3"
                dangerouslySetInnerHTML={{
                  __html: item?.description[locale as Locale],
                }}
              ></p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import { ComponentType, Locale } from "@/types/home";
import React from "react";

export const Travel: React.FC<ComponentType> = (props) => {
  const { locale, data, fileUrl, t } = props;

  return (
    <div className="container py-6">
      <h2
        data-aos="fade-down"
        data-aos-duration="700"
        className="font-bold text-[18px] md:text-[28px] mt-4 md:pt-6 text-center pb-4"
      >
        {t("riderbusiness.heading")}
      </h2>
      {data?.map((item, index) => (
        <div
          key={index}
          className={`md:flex items-center justify-around space-y-4 ${
            index % 2 !== 0 ? "flex-row-reverse" : "flex-row"
          }`}
        >
          <div>
            <img
              data-aos="zoom-in"
              data-aos-duration="900"
              loading="lazy"
              src={fileUrl + item?.picture_url}
              alt={item?.title[locale as Locale]}
              className="w-[95%] max-sm:h-[220px] md:w-[548px] object-contain "
            />
          </div>
          <div className="w-full md:w-[40%] text-center md:text-left">
            <h3
              data-aos="fade-right"
              data-aos-duration="900"
              className="heading mb-4 leading-none"
            >
              {item?.title[locale as Locale]}
            </h3>
            <p
              data-aos="fade-right"
              data-aos-duration="1100"
              className="paragraph"
              dangerouslySetInnerHTML={{ __html: item?.description[locale as Locale] }}
            ></p>
          </div>
        </div>
      ))}
    </div>
  );
};

import { ComponentType, Locale } from "@/types/home";
import React from "react";

export const ComponentWithIcons: React.FC<ComponentType> = (props) => {
  const { fileUrl, data, locale } = props;

  return (
    <div className="container py-[80px] grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 justify-start items-start gap-[48px] max-md:gap-[30px] max-md:justify-center ">
      {data?.map((item, idx) => (
        <div
          key={item?.id || idx}
          className="w-full lg:max-w-[293px] flex flex-col justify-between items-center lg:items-start"
        >
          <img
            src={fileUrl + item?.picture_url}
            alt=""
            data-aos="zoom-in"
            data-aos-duration="700"
            className="w-[100px] object-cover"
          />

          <h1
            data-aos="fade-right"
            data-aos-duration="700"
            className="mt-[24px] mb-[24px] heading font-bold leading-none"
          >
            {item?.title[props.locale as Locale]}
          </h1>
          <p
            data-aos="fade-right"
            data-aos-duration="800"
            className="paragraph font-[400] text-center lg:text-start"
            dangerouslySetInnerHTML={{
              __html: item?.description[locale as Locale],
            }}
          ></p>
        </div>
      ))}
    </div>
  );
};

import { ComponentType, Locale } from "@/types/home";
import React from "react";

export const Insurance: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl } = props;

  return (
    <>
      {data?.map((item) => {
        return (
          <div key={item.id} className="container py-12 px-4">
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-12">
              <img
                data-aos="zoom-in"
                data-aos-duration="700"
                loading="lazy"
                src={fileUrl + item?.picture_url}
                alt="Passenger Ratings"
                className="w-[170px] object-cover h-[170px]"
              />
              <div className="w-full md:w-auto text-center md:text-left">
                <h3
                  data-aos="fade-right"
                  data-aos-duration="700"
                  className="heading font-bold leading-none my-[24px]"
                >
                  {item?.title[locale as Locale]}
                </h3>
                <p
                  data-aos="fade-right"
                  data-aos-duration="900"
                  className="paragraph max-w-[608px]"
                  dangerouslySetInnerHTML={{
                    __html: item?.description[locale as Locale],
                  }}
                ></p>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

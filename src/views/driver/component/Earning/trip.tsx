import { ComponentType, Locale } from "@/types/home";
import React from "react";

export const Trip: React.FC<ComponentType> = (props) => {
  const { data, locale } = props;

  return (
    <>
      {data?.map((item) => {
        return (
          <div key={item?.id} className="bg-[rgb(231,246,255)] w-full py-12">
            <div className="max-w-screen-xl mx-auto text-center">
              <h2
                data-aos="fade-down"
                data-aos-duration="600"
                className="heading max-sm:leading-none font-bold mb-[24px]"
              >
                {item?.title[locale as Locale]}
              </h2>
              <p
                data-aos="fade-right"
                data-aos-duration="700"
                className="paragraph max-sm:leading-[22px] "
                dangerouslySetInnerHTML={{ __html: item?.description[locale as Locale] }}
              ></p>
            </div>
          </div>
        );
      })}
    </>
  );
};

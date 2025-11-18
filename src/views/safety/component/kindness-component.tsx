"use client";
import React from "react";

interface KindnessComponentProps {
  locale: string;
  data: any;
  secondData: any;
  fileUrl: string | undefined;
}

export const KindnessComponent: React.FC<KindnessComponentProps> = (props) => {
  const { locale, data, secondData, fileUrl } = props;

  return (
    <div className="container mx-auto px-4 my-12 pb-[100px]">
      {data?.map((item: any) => {
        return (
          <div
            key={item?.id}
            className="flex flex-col md:flex-row items-center gap-8 justify-around"
          >
            <img
              data-aos="zoom-in"
              data-aos-duration="800"
              loading="lazy"
              src={fileUrl + item?.picture_url}
              alt="Earnings Overview"
              className="max-w-[95%] md:max-w-md order-1"
            />
            <div className="max-w-[90%] sm:max-w-md text-center md:text-left order-2">
              <h2
                data-aos="fade-right"
                data-aos-duration="600"
                className="heading font-bold mb-[24px]"
              >
                {item?.title[locale]}
              </h2>
              <p
                data-aos="fade-right"
                data-aos-duration="600"
                className="paragraph mb-[12px]"
                dangerouslySetInnerHTML={{ __html: item?.description[locale] }}
              ></p>
            </div>
          </div>
        );
      })}
      {secondData?.map((item: any) => {
        return (
          <div
            key={item?.id}
            className="flex flex-col md:flex-row-reverse items-center gap-8 mt-12 justify-around"
          >
            <img
              data-aos="zoom-in"
              data-aos-duration="800"
              loading="lazy"
              src={fileUrl + item?.picture_url}
              alt="Earnings Breakdown"
              className="max-w-[95%] md:max-w-md order-1"
            />
            <div className="max-w-[90%] sm:max-w-md text-center md:text-left order-2">
              <h2
                data-aos="fade-right"
                data-aos-duration="600"
                className="heading font-bold mb-[12px] leading-none"
              >
                {item?.title[locale]}
              </h2>
              <p
                data-aos="fade-right"
                data-aos-duration="600"
                className="paragraph mb-[28px] pt-4"
                dangerouslySetInnerHTML={{
                  __html: item?.description[locale],
                }}
              ></p>
              {/* <Link to={item?.btn_link} onClick={scrollToTop}>
              <button
                data-aos="fade-right"
                data-aos-duration="600"
                id="bonus-section"
                className="button"
              >
                {item?.btn_text[locale]}{" "}
              </button>
            </Link> */}
            </div>
          </div>
        );
      })}
      <span id="bonus-section2"></span>
    </div>
  );
};

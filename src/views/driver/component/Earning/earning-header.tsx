import { ComponentType, Locale } from "@/types/home";
import React from "react";

export const EarningHeader: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl, t } = props;

  return (
    <>
      {data?.map((item) => {
        return (
          <div
            key={item?.id}
            className="relative bg-[var(--purple)] text-white mt-[80px]"
          >
            <div className="mx-auto flex flex-col-reverse md:flex-row items-center">
              <div className="w-full md:w-[40%] flex flex-col items-start text-left p-8">
                <h1
                  data-aos="fade-right"
                  data-aos-duration="700"
                  className="heading font-[bold] mt-[24px] leading-none"
                >
                  {item?.title[locale as Locale]}
                </h1>
                <p
                  data-aos="fade-right"
                  data-aos-duration="900"
                  className="mt-[24px] text-white"
                >
                  {t("earningDesc")}
                </p>
                {/* <Link onClick={scrollToTop} to={item?.btn_link}>
              <button
                data-aos="fade-right"
                data-aos-duration="1000"
                className="mt-[24px] bg-white text-[rgb(12,11,49)] font-bold px-8 py-3 rounded-full hover:bg-gray-200 transition cursor-pointer"
              >
                {item?.btn_text[locale]}
              </button>
            </Link> */}
              </div>

              <div className="w-full md:w-[60%] h-[calc(100vh-80px)]">
                <img
                  loading="lazy"
                  src={fileUrl + item?.picture_url}
                  alt="Driver Earnings"
                  className="w-full h-[calc(100vh-80px)] object-cover"
                />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

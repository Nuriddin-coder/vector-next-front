"use client";
import React from "react";

interface CareCardProps {
  data: any;
  locale: string;
  fileUrl: string | undefined;
}

export const CareCard: React.FC<CareCardProps> = (props) => {
  const { data, locale, fileUrl } = props;

  return (
    <div className="container grid grid-cols-1 sm:grid-cols-2 gap-[24px] lg:pb-[140px] pb-[80px] pt-10 lg:pt-[80px]">
      {data?.map((item: any, index: number) => {
        return (
          <div
            key={index}
            className="flex flex-col items-center text-center max-w-[400px] mx-auto"
            data-aos="fade-up"
            data-aos-delay={index * 100}
            data-aos-duration="600"
          >
            <img
              src={fileUrl + item?.picture_url}
              alt={`safety-icon-${index}`}
              className="w-[170px] h-[170px]"
            />
            <p
              className="paragraph text-black w-full sm:w-auto"
              dangerouslySetInnerHTML={{
                __html: item?.description[locale],
              }}
            ></p>
          </div>
        );
      })}
    </div>
  );
};

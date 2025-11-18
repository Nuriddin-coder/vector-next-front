import React from "react";

import Image from "next/image";
import { ComponentType, Locale } from "@/types/home";

export const AboutTools: React.FC<ComponentType> = (props) => {
  const { locale, data, fileUrl, t } = props;

  return (
    <div className="container">
      <h2 className="text-Clr1212 sm:text-[28px] md:text-[32px] lg:text-[36px] font-medium pb-5 lg:pb-10 text-center">
        {t("infosNumberTitle")}
      </h2>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-y-6">
        {data?.map((item) => {
          return (
            <div
              key={item?.id}
              className="p-4 lg:p-6 w-full max-w-[700px] lg:max-w-[440px] gap-x-5 border border-Clr_efef shadow-[0px_20px_54px_0px_rgba(169,169,169,0.12)] rounded-[28px]"
            >
              <Image
                width={60}
                height={60}
                src={fileUrl + item?.picture_url}
                alt=""
                className="object-cover pb-3"
              />
              <p
                className="text-Bodytext_color font-light"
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

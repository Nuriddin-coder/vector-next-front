"use client";
import { ImagePreview } from "@/components";
import { useLocale } from "next-intl";
import React from "react";

export const CertificateCard = ({ item }: any) => {

  const locale = useLocale();
  return (
    <div className="p-2 w-full lg:hover:shadow-[0px_20px_54px_0px_rgba(169,169,169,0.12)] rounded-[28px] border border-[#efefef]">
      <ImagePreview
        src={item?.picture_url}
        alt={item?.picture_url}
        className="w-full h-[280px]"
      />

      <div className="p-3">
        <div className="flex items-center gap-x-1 lg:text-[28px] text-[20px] text-Dark_background">
          <p>{item.certificate_num}</p>
        </div>
        <p
          className="text-Bodytext_color font-light lg:text-[18px] text-[14px]"
          dangerouslySetInnerHTML={{ __html: item?.description[locale] }}
        ></p>
      </div>
    </div>
  );
};

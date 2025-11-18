import { VideoPlayer } from "@/components";
import { ComponentType } from "@/types/home";
import React from "react";

export const AboutValue: React.FC<ComponentType> = (props) => {
  const { data, t } = props;

  return (
    <div className="container my-[60px] lg:my-[120px]">
      <h2 className="text-Clr1212 sm:text-[28px] md:text-[32px] lg:text-[36px] font-medium pb-5 lg:pb-10 text-center">
        {t("ourCompanyValue")}
      </h2>
      <div className="mx-auto w-full rounded-[28px]">
        <div className="w-full">
          {data?.map((item) => {
            return (
              <VideoPlayer
                src={item?.picture_url}
                initialMuted={false}
                className="w-full max-h-[552px]"
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

"use client";
import Image from "next/image";
import { fileUrl } from "@/constants/data";

type TeamType = {
  teamMembers: any;
  t: any;
};

export const TeamMemberSection: React.FC<TeamType> = (props) => {
  const { teamMembers, t } = props;

  return (
    <div className="pb-[80px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {teamMembers?.map((item: any, index: number) => {
        return (
          <div
            key={index + 1}
            className="bg-Light_background items-center hover:shadow-[0_20px_54px_0_rgba(169,169,169,0.12)] hover:border-Clr_efef border border-transparent cursor-pointer hover:bg-white transition-all duration-200 w-full gap-x-2 p-4 rounded-[28px]"
          >
            <Image
              width={50}
              height={50}
              className="w-[50px] h-[50px] rounded-full object-cover mb-2 bg-transparent"
              src={fileUrl + item?.picture_url}
              alt=""
            />
            <div>
              <p className="text-[#121212] md:text-[22px] leading-none pt-1">
                {item?.full_name}
              </p>
              <p className="text-Bodytext_color text-[14px] font-light md:text-[18px] pt-1">
                {t(`about.vacancies.${item?.position}`)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
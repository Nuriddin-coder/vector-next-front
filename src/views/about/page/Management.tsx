"use client";
/// Icon's:
import { EmailManagIcon } from "@/assets/icons/email-manag-icon";
// import { DatePickerIcon } from "@/assets/icons/date-picker-icon";

/// Hooks:
import { hoc } from "@/utils";
import { useVacanciesProps } from "../props/useVacanciesProps";

/// Component's
import { MainLoader, NavigateHeading } from "@/components";
// import { bigBoss } from "../mock-data";
// import { TeamMemberSection } from "../component";
import { useManagementProps } from "../props/useManagementProps";

export const Management = hoc(useManagementProps, (props) => {
  const { t, data, isFetching, locale } = props;
  const ceoData = data?.find((item) => item?.order_num === 1);
  // const teamMembers = data?.filter((item) => item?.order_num !== 1);

  return (
    <>
      {isFetching ? (
        <MainLoader />
      ) : (
        <div className="container">
          <NavigateHeading t={t} title="about.management.title" />

          {/* <h1 className="lg:text-[44px] pb-[48px] text-[30px] font-bold text-Dark_background leading-[130%]">
            {t("about.management.title")}
          </h1> */}

          <div className="p-8 rounded-[28px] border border-Clr_efef bg-Light_background mb-[80px] lg:mb-[129px]">
            <div
              key={ceoData?.id}
              className="md:flex items-center justify-between"
            >
              <div className="pb-10 md:p-0 space-y-1">
                <h2 className="text-Dark_background font-medium text-[20px] lg:text-[36px]">
                  {ceoData?.full_name}
                </h2>
                <p className="text-Bodytext_color font-light text-[18px] lg:text-[24px] pb-4">
                  {ceoData?.position}
                </p>

                <div className="flex items-center gap-x-2">
                  <EmailManagIcon />
                  <p className="text-[#121212] text-[16px] font-manrope lg:text-[20px]">
                    {ceoData?.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            {/* <h2 className="text-center text-[#121212] text-[24px] lg:text-[30px] pb-[40px]">
              {t("about.management.title2")}
            </h2> */}
            {/* <TeamMemberSection teamMembers={teamMembers} t={t} /> */}
          </div>
        </div>
      )}
    </>
  );
});

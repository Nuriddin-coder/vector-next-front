"use client";
import Image from "next/image";
import { Link, scrollToTop } from "@/components/index";

/// Img's :
import LogoBig from "@/assets/images/log-main.png";
import { hoc } from "@/utils";
import { useHeaderProps } from "../header/props/useHeaderProps";
import {
  aboutUs,
  businessLinks,
  contact,
  socialFooterLink,
} from "@/constants/data";

export const Footer = hoc(useHeaderProps, (props) => {
  const { t, childTabId, parentTabId } = props;

  const driverLinks = [
    {
      id: 1,
      title: "header.driver.becomedriver",
      path: "/driver/apply",
    },
    {
      id: 2,
      title: "header.driver.earnings",
      path: "/driver/earnings",
    },

    {
      id: 4,
      title: "header.driver.help",
      path: `/driver/help?childTabId=${childTabId}&parentTabId=${parentTabId}`,
    },
  ];

  const riderLinks = [
    {
      id: 1,
      title: "header.main.get_ride",
      path: "/rider/getride",
    },
    {
      id: 3,
      title: "header.driver.cities",
      path: "/rider/ridercities",
    },
    {
      id: 4,
      title: "header.safety.reliable",
      path: "/safety/reliable",
    },
    {
      id: 5,
      title: "header.main.safety",
      path: "/safety",
    },
    {
      id: 6,
      title: "header.driver.help",
      path: `/rider/help?childTabId=${childTabId}&parentTabId=${parentTabId}`,
    },
  ];

  return (
    <footer className="bg-Dark_background lg:pt-[79px] pt-[36px] pb-2">
      <div className="container">
        <div className="mt-[36px] lg:mt-0 lg:flex items-start justify-between">
          <div>
            <div className="flex items-center gap-x-2">
              <Image
                src={LogoBig}
                alt="Logo"
                width={60}
                height={60}
                loading="lazy"
              />
              <h2 className="text-[24px] text-white mt-2 font-bold">Vector</h2>
            </div>
            <p className="text-Bodytext_color max-w-[370px] lg:max-w-[250px] text-[17px] leading-[26px] font-normal font-manrope">
              {t("footerTitle")}
            </p>
            <div className="flex items-center gap-x-[6px] mt-4 lg:mt-10 pb-4 md:p-0">
              {socialFooterLink.map((item) => (
                <Link
                  href={"#"}
                  className="w-[38px] h-[38px] hover:bg-Primary_app transition-all duration-200 rounded-full bg-[#353C49] flex justify-center items-center cursor-pointer"
                  key={item.id}
                >
                  {<item.icon />}
                </Link>
              ))}
            </div>
          </div>

          {/* Biz haqimizda */}
          <div>
            <h2 className="text-[#505561] text-[20px] font-bold mb-[24px]">
              {t("aboutCompany")}
            </h2>
            <div className="flex flex-col gap-y-3 pb-4 lg:p-0">
              {aboutUs.map((item) => (
                <Link
                  href={item?.path}
                  key={item.id}
                  onClick={scrollToTop}
                  className="text-white hover:text-Bodytext_color transition-all duration-150 text-[18px] cursor-pointer"
                >
                  {t(item.title)}
                </Link>
              ))}
            </div>
          </div>

          {/* Haydovchi bolish */}
          <div>
            <h2 className="text-[#505561] text-[20px] font-bold mb-[24px]">
              {t("main.2.btn")}
            </h2>
            <div className="flex flex-col gap-y-3">
              {driverLinks.map((item) => (
                <Link
                  href={item?.path}
                  key={item.id}
                  onClick={scrollToTop}
                  className="text-white hover:text-Bodytext_color transition-all duration-150 text-[18px] cursor-pointer"
                >
                  {t(item.title)}
                </Link>
              ))}
            </div>
          </div>

          {/* Yo'lovchilar uchun */}
          <div>
            <h2 className="text-[#505561] text-[20px] font-bold mb-[24px] mt-4 lg:mt-0">
              {t("ridermain.forRider")}
            </h2>
            <div className="flex flex-col gap-y-3">
              {riderLinks.map((item) => (
                <Link
                  href={item?.path}
                  onClick={scrollToTop}
                  key={item.id}
                  className="text-white hover:text-Bodytext_color transition-all duration-150 text-[18px] cursor-pointer"
                >
                  {t(item.title)}
                </Link>
              ))}
            </div>
          </div>

          {/* Hamkorlik uchun */}
          <div>
            <h2 className="text-[#505561] text-[20px] font-bold mb-[24px] mt-4 lg:mt-0">
              {t("header.main.business")}
            </h2>
            <div className="flex flex-col gap-y-3">
              {businessLinks?.map((item) => (
                <Link
                  href={item?.path}
                  onClick={scrollToTop}
                  key={item.id}
                  className="text-white hover:text-Bodytext_color transition-all duration-150 text-[18px] cursor-pointer"
                >
                  {t(item.title)}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="max-w-[300px]">
            <h2 className="text-[#505561] text-[20px] font-bold mb-[24px] mt-4 lg:mt-0">
              {t("header.main.contact")}
            </h2>
            {contact.map((item) => (
              <div className="flex items-center gap-x-4 mb-4" key={item.id}>
                <span className="">{<item.icon />}</span>
                <p
                  key={item.id}
                  className="text-white text-[18px] cursor-pointer"
                >
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="container text-Bodytext_color text-[14px] mt-[36px] pt-[16px] border-t border-[#353C49]">
          © 2025 Vector Inc. {t("footerProtect")}
        </div>
      </div>
    </footer>
  );
});

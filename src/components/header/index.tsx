"use client";
import React from "react";

/// Hook's :
import { hoc } from "@/utils";
import { useHeaderProps } from "./props/useHeaderProps";

/// Icon's :
import { SlMenu } from "react-icons/sl";
import { RiCloseLargeFill } from "react-icons/ri";

/// Img's :
import logo from "@/assets/images/log-main.png";
import Image from "next/image";

/// Component's :
import { LocaleSwitcher } from "../locale-switcher";
import { Link, scrollToTop } from "@/components/index";

export const Header = hoc(useHeaderProps, (props) => {
  const {
    t,
    currentPath,
    isActiveRouter,
    showButton,
    toggleMenu,
    showMenu,
    activeLink,
    parentTabId,
    childTabId,
  } = props;

  const driverPath = [
    {
      id: 1,
      path: "/driver",
      title: "header.main.driver",
    },
    {
      id: 2,
      path: "/driver/earnings",
      title: "header.driver.earnings",
    },
    {
      id: 3,
      path: "/driver/drivercities",
      title: "header.rider.cities",
    },
    {
      id: 4,
      path: `/driver/help/?childTabId=${childTabId}&parentTabId=${parentTabId}`,
      title: "header.rider.help",
    },
  ];
  const riderPath = [
    {
      id: 1,
      path: "/rider",
      title: "header.main.rider",
    },
    {
      id: 2,
      path: "/rider/ridercities",
      title: "header.driver.cities",
    },
    // {
    //   id: 3,
    //   path: "/rider/forbusiness",
    //   title: "header.rider.forbusiness",
    // },
    {
      id: 4,
      path: `/rider/help/?childTabId=${childTabId}&parentTabId=${parentTabId}`,
      title: "header.rider.help",
    },
  ];

  return (
    <header>
      <div className="fixed w-full top-0 bg-white z-40 ">
        <div
          className={`container flex justify-between px-4 items-center h-[80px] ${
            showButton ? "shadow-md  rounded-2xl" : ""
          }`}
        >
          <Link href={`/`}>
            <Image
              onClick={scrollToTop}
              src={logo}
              width={56}
              height={56}
              alt="logoVector"
              role="button"
              loading="lazy"
            />
          </Link>

          <div
            className={`flex items-center max-lg:hidden ${
              currentPath ? "w-full justify-end" : "justify-center"
            }`}
          >
            <Link href="/rider/getride">
              <button
                onClick={scrollToTop}
                data-aos="zoom-out-down"
                data-aos-duration="500"
                className={`${
                  currentPath === "driver" ||
                  currentPath === "rider" ||
                  currentPath === "safety"
                    ? "hidden"
                    : "flex"
                } p-[12px_25px] bg-[var(--purple)] text-[#ffffff] rounded-[48px] cursor-pointer font-bold`}
              >
                <span
                  className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                >
                  {t("header.main.get_ride")}
                </span>
              </button>
            </Link>

            {/* Safety */}
            <div
              className={`${
                currentPath === "safety"
                  ? "w-full gap-[32px] pl-[25px] flex "
                  : "px-[22px] hidden"
              }  uppercase text-[var(--black)] text-[15px] font-[700] h-[80px] items-center`}
            >
              <Link
                href="/safety"
                data-aos="zoom-out-down"
                data-aos-duration="500"
                onClick={scrollToTop}
                className={`font-[700] text-[15px] cursor-pointer hover:text-[var(--purple)] ${
                  activeLink(`/safety`)
                    ? "text-[var(--purple)]"
                    : "text-[#0C0B31]"
                }`}
              >
                <span
                  className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                >
                  {t("header.main.safety")}
                </span>
              </Link>
              {currentPath === "safety" && (
                <div className="flex gap-[32px] font-[400] items-center text-[#0C0B31] text-[14px]">
                  <Link
                    data-aos="fade-down"
                    data-aos-duration="700"
                    href="/safety/reliable"
                    onClick={scrollToTop}
                    className={`font-[700] text-[15px] cursor-pointer hover:text-[var(--purple)] ${
                      activeLink(`/safety/reliable`)
                        ? "text-[var(--purple)]"
                        : "text-[#0C0B31]"
                    }`}
                  >
                    <span
                      className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                    >
                      {t("header.safety.reliable")}
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Driver */}
            <div
              className={`uppercase text-[var(--black)] text-[15px] font-[700] h-[80px] flex items-center  ${
                currentPath === "driver"
                  ? "w-full gap-[32px] pl-[25px] "
                  : "px-[22px] "
              } `}
            >
              {currentPath !== "driver" && (
                <Link
                  data-aos="zoom-out-down"
                  data-aos-duration="500"
                  className={`${
                    activeLink("/driver")
                      ? "text-[var(--purple)] hover:text-[var(--purple)]"
                      : "hover:text-[var(--purple)]"
                  }`}
                  href="/driver"
                  onClick={scrollToTop}
                >
                  <span
                    className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                  >
                    {t("header.main.driver")}
                  </span>
                </Link>
              )}
              {activeLink(`/driver`) && (
                <div className="flex gap-[32px] font-[400] text-[#0C0B31] text-[14px] items-center">
                  {driverPath?.map((driver, index) => {
                    return (
                      <Link
                        key={index}
                        href={`${driver?.path}`}
                        onClick={scrollToTop}
                        className={`${
                          activeLink(`${driver?.path}`)
                            ? "text-[var(--purple)] hover:text-[var(--purple)]"
                            : "hover:text-[var(--purple)]"
                        } ${
                          driver?.path === "/driver" &&
                          "text-[var(--purple)] font-[700] text-[15px] cursor-pointer hover:text-[var(--purple)]"
                        }`}
                      >
                        <span
                          className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                        >
                          {t(driver?.title)}
                        </span>
                      </Link>
                    );
                  })}
                  <Link href={`/driver/apply`} onClick={scrollToTop}>
                    <button className="p-[8px_20px] bg-[var(--purple)] text-[#ffffff] rounded-[48px] font-bold cursor-pointer">
                      {t("header.driver.becomedriver")}
                    </button>
                  </Link>
                </div>
              )}
            </div>

            {/* Rider */}
            <div
              className={`${
                currentPath === "rider"
                  ? "w-full gap-[32px] pl-[25px]"
                  : "px-[22px] "
              } uppercase text-[var(--black)] text-[15px] font-[700] h-[80px] flex items-center`}
            >
              {currentPath !== "rider" && (
                <Link
                  data-aos="zoom-out-down"
                  data-aos-duration="500"
                  className={`${
                    activeLink("/rider")
                      ? "text-[var(--purple)] hover:text-[var(--purple)]"
                      : "hover:text-[var(--purple)]"
                  }`}
                  href="/rider"
                  onClick={scrollToTop}
                >
                  <span
                    className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                  >
                    {t("header.main.rider")}
                  </span>
                </Link>
              )}
              {activeLink(`/rider`) && (
                <div className="flex gap-[32px] font-[400] items-center text-[#0C0B31] text-[14px]">
                  {riderPath?.map((item: any) => {
                    return (
                      <Link
                        href={`${item?.path}`}
                        onClick={scrollToTop}
                        className={`${
                          activeLink(`${item?.path}`)
                            ? "text-[var(--purple)] hover:text-[var(--purple)]"
                            : "hover:text-[var(--purple)]"
                        } ${
                          item?.path === "/rider" &&
                          "text-[var(--purple)] font-[700] text-[15px] cursor-pointer hover:text-[var(--purple)]"
                        }`}
                      >
                        <span
                          className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                        >
                          {t(item?.title)}
                        </span>
                      </Link>
                    );
                  })}
                  <Link href="/rider/getride" onClick={scrollToTop}>
                    <button className="p-[12px_25px_12px_25px] bg-[var(--purple)] text-[#ffffff] rounded-[48px] cursor-pointer font-bold">
                      {t("header.rider.get_ride")}
                    </button>
                  </Link>
                </div>
              )}
            </div>

            {/* Business */}
            <div className="uppercase text-[var(--black)] text-[15px] font-[700] px-[22px]  h-[80px] flex items-center">
              <Link
                data-aos="zoom-out-down"
                data-aos-duration="500"
                className={`${
                  activeLink("/business")
                    ? "text-[var(--purple)] hover:text-[var(--purple)]"
                    : "hover:text-[var(--purple)]"
                }`}
                href="/business"
                onClick={scrollToTop}
              >
                <span
                  className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                >
                  {t("header.main.business")}
                </span>
              </Link>
            </div>

            {/* Language */}
            <div className="ml-[22px]">
              <LocaleSwitcher />

              {/* <SwitchLang
                options={[
                  { value: "uz", label: "UZ", emoji: "🇺🇿" },
                  { value: "en", label: "EN", emoji: "🇺🇸" },
                  { value: "ru", label: "RU", emoji: "🇷🇺" },
                ]}
                handleSwitchLang={(val) => {
                  changeLanguage(val);
                  scrollToTop();
                }}
              /> */}
            </div>
          </div>

          {/* Mobile Menu */}

          <div className="items-center gap-[12px] hidden max-lg:flex px-[12px] py-[8px]">
            <Link href="/rider/getride" onClick={scrollToTop}>
              <button
                data-aos="fade-down"
                data-aos-duration="700"
                className="min-w-[42px] min-h-[42px] px-[20px] bg-[var(--purple)] text-[#ffffff] rounded-[48px] cursor-pointer font-bold paragraph"
              >
                <span
                  className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                >
                  {t("header.rider.get_ride")}
                </span>
              </button>
            </Link>
            <button
              onClick={toggleMenu}
              data-aos="fade-down"
              data-aos-duration="700"
              aria-label="Open menu"
              className="flex items-center justify-center min-w-[48px] min-h-[48px] rounded-full"
            >
              <SlMenu className="heading max-md:heading" />
            </button>
          </div>
        </div>
      </div>

      {currentPath === "business" && (
        <div className="bg-[#F4F4FA] h-[60px] flex justify-center items-center fixed w-full z-[90] mt-[-60px]">
          <div className="container flex justify-start gap-10 items-center text-[12px] px-[128px] max-lg:px-[70px] max-md:px-[15px] max-md:gap-5 max-md:text-[15px] overflow-x-auto ">
            <Link
              data-aos="fade-down"
              data-aos-duration="700"
              href="/business/products"
              className="text-[15px] font-[500]"
              onClick={scrollToTop}
            >
              <span
                className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
              >
                {t("header.business.products")}
              </span>
            </Link>
            <Link
              data-aos="fade-down"
              data-aos-duration="900"
              href="/business/contact"
              className="text-[15px] font-[500]"
              onClick={scrollToTop}
            >
              <span
                className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
              >
                {t("header.business.contactus")}
              </span>
            </Link>
          </div>
        </div>
      )}

      <div
        className={`fixed z-[99] top-0 right-0 w-full h-screen transform transition-transform duration-[0.8s] ${
          showMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-5  w-full">
          <div className="w-full h-[100vh] bg-[#ffffff]">
            {/* Home */}
            <div className="border-b border-[#0C0B3129] w-full bg-[#ffffff]">
              <div className="container flex justify-between items-center w-full h-[80px]">
                <Link
                  onClick={() => {
                    toggleMenu();
                    scrollToTop();
                  }}
                  href="/"
                  className="mr-[20px]"
                >
                  <Image
                    loading="lazy"
                    src={logo}
                    alt="logoVector"
                    width={56}
                    height={56}
                  />
                </Link>
                <RiCloseLargeFill
                  onClick={toggleMenu}
                  className="max-md:heading heading cursor-pointer text-[black]"
                />
              </div>
            </div>

            {/* Driver */}
            <div className="max-md:p-[25px] p-[30px] flex flex-col justify-start items-start">
              {driverPath?.map((item: any) => {
                return (
                  <Link
                    key={item?.id}
                    onClick={() => {
                      toggleMenu();
                      scrollToTop();
                    }}
                    href={item?.path}
                    className={`max-md:text-[14px] text-[17px] font-[400] max-md:mb-[16px] mb-[22px] ${
                      isActiveRouter === "/driver" ? "text-prm" : "text-black"
                    }`}
                  >
                    <span
                      className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                    >
                      {t(item?.title)}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Rider */}
            <div className="max-md:p-[25px] p-[30px] flex flex-col justify-start items-start border-b border-t border-[#0C0B3129]">
              {riderPath?.map((item: any) => {
                return (
                  <Link
                    key={item?.id}
                    onClick={() => {
                      toggleMenu();
                      scrollToTop();
                    }}
                    href={item?.path}
                    className={`max-md:text-[14px] text-[17px] font-[400] max-md:mb-[16px] mb-[22px] ${
                      isActiveRouter === "/rider" ? "text-prm" : "text-black"
                    }`}
                  >
                    {/*RIDER*/}
                    <span
                      className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                    >
                      {t(item?.title)}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Business */}
            <div className="max-md:p-[25px] p-[30px] flex flex-col justify-start items-start">
              <Link
                onClick={() => {
                  toggleMenu();
                  scrollToTop();
                }}
                href="/business"
                className={`max-md:paragraph text-[19px] font-[700] ${
                  isActiveRouter === "/business" ? "text-prm" : "text-black"
                }`}
              >
                <span
                  className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[var(--purple)]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                >
                  {t("header.main.business")}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
});

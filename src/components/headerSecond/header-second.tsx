"use client";
import { Drawer, Modal } from "antd";

//// Icon's :
import { CloseIcon } from "@/assets/icons/close-icon";
import { BurgerIcon } from "@/assets/icons/burger-icon";
import { OutlineArrowIcon } from "@/assets/icons/outline-arrow-icon";
import { CallIcon } from "@/assets/icons/call-icon";

import LogoBig from "@/assets/images/log-main.png";
import LogoDeliver from "@/assets/images/logo-for-hero.png";

import Image from "next/image";
import { hoc } from "@/utils";
import { useHeaderProps } from "../header/props/useHeaderProps";
import { PrimaryBtn } from "../primary-btn";
import { HeaderAccordion } from "../header-accordion";

/// Component's:
import { Link, LocaleSwitcher } from "@/components";

export const HeaderSecond = hoc(useHeaderProps, (props) => {
  const {
    t,
    onClose,
    open,
    showDrawer,
    mainNavigateHeader,
    pathname,
    businessChildNavigateItem,
    setIsModalOpen,
    isModalOpen,
    handleLangClick,
    handleCancel,
    isSticky,
  } = props;

  return (
    <header>
      {/* Mobile */}
      <div className="flex lg:hidden items-center justify-between py-2 mx-3 mt-5 bg-Light_background px-2 rounded-[20px]">
        <button
          className="bg-white py-[11px] px-3 border border-Primary_app rounded-[12px]"
          onClick={showDrawer}
        >
          <BurgerIcon />
        </button>
        <Drawer
          title={
            <div className="flex items-center justify-between gap-x-[6px]">
              <h3 className="text-[24px] text-Dark_background font-medium font-Manrope">
                {t("menu")}
              </h3>
              <span onClick={onClose}>
                <CloseIcon />
              </span>
            </div>
          }
          onClose={onClose}
          open={open}
          width={"100%"}
          placement="left"
          closeIcon={false}
          className="drawer_height"
        >
          <div className="flex flex-col justify-between h-[calc(100vh-90px)]">
            <HeaderAccordion close={onClose} />
            <div className="pb-4">
              {/* <div className="flex items-center justify-between gap-x-2">
                {langItem.map((item: any) => {
                  return (
                    <button
                      key={item.key}
                      onClick={() => handleLangClick(item.onClick)}
                      className={`${
                        item.active
                          ? "bg-Secondary border-Primary_app"
                          : "border-[#F4F4F4]"
                      } flex items-center gap-x-2 px-4 py-[10px] border  w-[112px] rounded-[24px]`}
                    >
                      {<item.icon />}
                      {item.label}
                    </button>
                  );
                })}
              </div> */}
              <PrimaryBtn
                iconRight={OutlineArrowIcon}
                className={`mt-4 mx-auto`}
              >
                {t("login")}
              </PrimaryBtn>
            </div>
          </div>
        </Drawer>

        <div className="flex items-center gap-x-[6px]">
          {pathname === "/business/deliver" ? (
            <Image
              width={41}
              height={41}
              src={LogoDeliver}
              alt=""
              className="w-[41px] h-[41px]"
            />
          ) : (
            <Image
              width={41}
              height={41}
              src={LogoBig}
              alt=""
              className="w-[41px] h-[41px]"
            />
          )}
          <h3 className="text-Dark_background font-bold font-Manrope">
            Vector
          </h3>
        </div>

        <PrimaryBtn
          iconRight={OutlineArrowIcon}
          onClick={() => setIsModalOpen(true)}
        >
          {t("login")}
        </PrimaryBtn>
      </div>

      {/* Desktop */}
      <div className="container mt-4">
        <div className="hidden lg:mb-5 lg:flex items-center justify-between ">
          <div className="flex items-center gap-x-3">
            {mainNavigateHeader?.map((item: any) => (
              <Link
                href={item.path}
                key={item.id}
                className={`${
                  pathname === item.path ? "bg-Light_background" : ""
                } rounded-[12px] px-4 py-1`}
              >
                <p className="font-light text-[16px] font-spaceGrotesk">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-x-[36px]">
            <div className={"px-4 p flex items-center gap-x-2 font-manrope"}>
              <span className="bg-Light_background rounded-[12px] h-[38px] w-[38px] flex items-center justify-center">
                <CallIcon />
              </span>
              +998 55 500 19 19
            </div>
            <LocaleSwitcher />
          </div>
        </div>
        <div
          style={{
            transform: isSticky
              ? `translateY(-${Math.min(scrollY, 30)}px)`
              : "translateY(0px)",
          }}
          className={`bg-Light_background transition-all rounded-2xl pr-3 pl-[36px] duration-300 ${
            isSticky
              ? "lg:fixed lg:top-12 z-30 left-0 right-0 lg:w-full lg:max-w-[1353px] lg:mx-auto transition-all duration-300 transform-gpu"
              : ""
          }  hidden lg:flex items-center justify-between`}
        >
          <Link href="/" className="flex cursor-pointer items-center gap-x-2">
            {pathname === "/business/deliver" ? (
              <Image
                height={64}
                width={64}
                className="w-[64px] h-[64px]"
                src={LogoDeliver}
                alt=""
              />
            ) : (
              <Image
                height={64}
                width={64}
                className="w-[64px] h-[64px]"
                src={LogoBig}
                alt=""
              />
            )}

            <h2 className="text-Dark_background font-bold text-[24px] md:mt-[10px]">
              Vector
            </h2>
          </Link>

          <div className="flex items-center gap-x-10">
            {businessChildNavigateItem.map((item: any) => (
              <Link
                href={item.path}
                key={item.id}
                className={`${
                  pathname === item.path ? "bg-Light_background" : ""
                } rounded-[12px] px-4 py-1 hover:after:scale-x-100 hover:after:origin-left hover:text-[var(--purple)] transition-all duration-300`}
              >
                <span
                  className="relative inline-block
                after:content-[''] after:absolute after:left-0 after:bottom-0
                after:h-[2px] after:w-full after:bg-[#3D1BBA]
                after:transform after:scale-x-0 after:origin-left
                after:transition-transform after:duration-300
                hover:after:scale-x-100 hover:after:origin-left"
                >
                  {t(item.title)}
                </span>
              </Link>
            ))}
          </div>

          <PrimaryBtn
            onClick={() => setIsModalOpen(false)}
            iconRight={OutlineArrowIcon}
          >
            {t("login")}
          </PrimaryBtn>

          <Modal
            closable={{ "aria-label": "Custom Close Button" }}
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
            title={
              <div className="flex justify-center">
                <p>{t("login")}</p>
              </div>
            }
          >
            {/* <Register setIsModalOpen={setIsModalOpen} t={t} /> */}
          </Modal>
        </div>
      </div>
    </header>
  );
});
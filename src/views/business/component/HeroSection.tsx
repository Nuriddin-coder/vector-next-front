"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import { usePathname } from "next/navigation";

interface HeroSectionType {
  locale: string;
  fileUrl: string | undefined;
  data: any;
}

export const MainHeroSection: React.FC<HeroSectionType> = (props) => {
  const { locale, fileUrl, data } = props;
  const pathname = usePathname();

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {data?.map((item: any) => {
        const extantion = item?.picture_url?.split(".").pop().toLowerCase();

        let fileType = "";
        let color = "";
        switch (extantion) {
          case "jpg":
          case "jpeg":
            fileType = "image/jpeg";
            break;
          case "png":
            fileType = "image/png";
            break;
          case "gif":
            fileType = "image/gif";
            break;
          case "mp4":
            fileType = "video/mp4";
            break;
          default:
            fileType = "unknown";
        }

        switch (pathname) {
          case "/business/deliver":
            color = "text-Dark_background";
            break;
          case "/business/vehicles":
            color = "text-Dark_background";
            break;
          default:
            color = "text-white";
        }

        return (
          <section
            key={item?.id}
            className={`pt-[140px] lg:pt-[100px]`}
            style={{ background: item?.color }}
          >
            <div className="container lg:flex items-center pb-[80px] lg:pt-[40px] lg:pb-[100px] justify-between">
              <div>
                <h1
                  className={`${color} md:mx-auto text-center md:max-w-[600px] pb-4 md:pb-0 lg:text-start lg:max-w-[680px] lg:text-[54px] text-[36px] font-bold leading-[130%]`}
                >
                  {item?.title[locale]}
                </h1>
              </div>
              <div data-aos="fade-left" data-aos-duration="500" className="">
                {fileType === "video/mp4" ? (
                  <video
                    className={`w-[353px] md:w-[400px] lg:h-[400px] xl:w-[535px] mx-auto`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload noplaybackrate nofullscreen"
                  >
                    <source
                      src={fileUrl + item?.picture_url}
                      type="video/mp4"
                    />
                  </video>
                ) : (
                  <img
                    className="w-[353px] md:w-[400px] bg-white xl:w-[535px] mx-auto"
                    src={fileUrl + item?.picture_url}
                    alt=""
                  />
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
};

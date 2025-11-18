import React from "react";

/// Component's :
import { Link } from "@/components";
import Image from "next/image";

/// Icon's :
import { FaArrowRightLong } from "react-icons/fa6";


/// Type's
import { ComponentType, Locale } from "@/types/home";

export const MainRady: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl, scrollToTop } = props;

  return (
    <>
      {data?.map((item) => {
        return (
            <div key={item?.id} className=" container lg:px-[50px] py-[120px] max-md:py-[39px] flex flex-row-reverse justify-between items-center max-lg:flex-col gap-[120px] max-lg:gap-[10px]">
              <div className="max-lg:w-[43%] lg:mr-[120px] max-lg:text-center max-md:w-full max-md:flex max-md:flex-col max-md:items-center max-md:justify-center max-w-[501px]">
                <h1
                  data-aos="fade-right"
                  data-aos-duration="500"
                  className="heading font-bold leading-none mt-[9px] mb-[24px] max-md:heading"
                >
                  {item?.title[locale as Locale]}
                </h1>
                <p
                  data-aos="fade-right"
                  data-aos-duration="400"
                  className="paragraph font-[400] leading-[20px] mb-[12px]"
                  dangerouslySetInnerHTML={{
                    __html: item?.description[locale as Locale],
                  }}
                ></p>

                <div
                  data-aos="fade-right"
                  data-aos-duration="800"
                  className="flex justify-start items-center mt-[24px] gap-[32px] max-lg:flex-col"
                >
                  <Link href={item?.btn_link}>
                    <button onClick={scrollToTop} className="button">
                      {item?.btn_text[locale as Locale]}
                    </button>
                  </Link>
                  <Link
                    href={item?.btn2_link}
                    onClick={scrollToTop}
                    className="flex justify-center items-center gap-[8px] max-lg:gap-[20px] max-lg:mt-3 max-md:mt-0"
                  >
                    <p className="paragraph font-[700] leading-[22px]">
                      {item?.btn2_text[locale as Locale]}
                    </p>
                    <FaArrowRightLong className="text-[22px] " />
                  </Link>
                </div>
              </div>
              <Image
                data-aos="zoom-in"
                data-aos-duration="1000"
                loading="lazy"
                src={fileUrl + item?.picture_url}
                alt="homeImg2"
                width={404}
                height={400}
                className="object-cover"
              />
            </div>
        );
      })}
    </>
  );
};

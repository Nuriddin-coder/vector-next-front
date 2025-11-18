import { ComponentType, Locale } from "@/types/home";
import React from "react";
import { Link, scrollToTop } from "@/components/index";
import { BsArrowRight } from "react-icons/bs";
import Image from "next/image";

export const ComponentSectionThird: React.FC<ComponentType> = (props) => {
  const { data, locale, fileUrl } = props;

  return (
    <div>
      {data?.map((item) => {
        return (
          <div
            key={item?.id}
            className="container flex justify-between items-end max-md:flex-col max-md:justify-center max-md:items-center py-[40px] lg:py-[60px]"
          >
            <h1
              data-aos="fade-right"
              data-aos-duration="500"
              className="heading font-bold leading-none max-w-[600px] lg:mb-[182px]"
            >
              {item?.title[locale as Locale]}
            </h1>

            <Image
              data-aos="zoom-in"
              data-aos-duration="600"
              width={400}
              height={500}
              className="h-[600px] object-cover"
              src={fileUrl + item?.picture_url}
              alt=""
            />

            <div className="max-md:text-center lg:mb-[100px]">
              <p
                data-aos="fade-left"
                data-aos-duration="500"
                className="paragraph font-[400] leading-[22px] mb-[24px] max-w-[500px] max-md:mt-[0px]"
                dangerouslySetInnerHTML={{
                  __html: item?.description[locale as Locale],
                }}
              ></p>
              {item?.btn_link && (
                <Link
                  onClick={scrollToTop}
                  href={item?.btn_link}
                  data-aos="fade-left"
                  data-aos-duration="500"
                  className="flex items-center gap-[9px] max-md:justify-center"
                >
                  <p className="paragraph font-[700] leading-[22px]">
                    {item?.btn_text[locale as Locale]}
                  </p>
                  <BsArrowRight className="text-[22px]" />
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

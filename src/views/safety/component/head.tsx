"use client";
import { useEffect } from "react";
import AOS from "aos";
import { ComponentType } from "@/types/home";

export const Head: React.FC<ComponentType> = (props) => {
  const { locale, data, fileUrl } = props;

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {data?.map((item: any) => {
        return (
          <section
            key={item?.id}
            className="w-full bg-no-repeat bg-center bg-cover flex items-center justify-center text-white text-center px-4 
             h-[120vh] max-md:h-[80vh] max-sm:h-[45vh]"
            style={{
              backgroundImage: `url(${fileUrl + item?.picture_url})`,
              backgroundPosition: "center 60%",
            }}
          >
            <h2
              data-aos="fade-down"
              data-aos-duration="700"
              className="heading font-bold leading-snug max-w-4xl mx-auto pb-24"
            >
              {item?.title[locale]}
            </h2>
          </section>
        );
      })}
    </>
  );
};

"use client";
import { useEffect } from "react";
import AOS from "aos";

interface ContactMain {
  data: any;
  locale: any;
  secondData: any;
  thirdData: any;
  fileUrl: any;
}

export const ContactMain: React.FC<ContactMain> = (props) => {
  const { data, locale, secondData, thirdData, fileUrl } = props;

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {data?.map((item: any, idx: number) => {
        return (
          <div key={idx} className="bg-[rgb(235,236,254)] mt-[140px]">
            <div className="container w-full py-16 flex justify-center">
              <h1
                data-aos="fade-right"
                data-aos-duration="700"
                className="container text-[50px] font-semibold leading-none text-center"
              >
                {item?.title[locale]}
              </h1>
            </div>
          </div>
        );
      })}

      {thirdData?.map((item: any, idx: number) => {
        return (
          <div
            key={idx}
            className="container flex flex-col sm:flex-row justify-between items-center my-[58px] text-center sm:text-left"
          >
            <h1
              data-aos="fade-right"
              data-aos-duration="700"
              className="heading sm:heading font-bold leading-none text-center"
            >
              {item?.title[locale]}
            </h1>
          </div>
        );
      })}

      <div className="container grid grid-cols-1 pb-[60px] sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-6">
        {secondData?.map((item: any, idx: number) => (
          <div
            key={item?.id || idx}
            className="rounded-[16px] bg-white shadow-md flex flex-col items-center text-center p-6 transition-transform"
            data-aos="fade-up"
            data-aos-duration="700"
          >
            <h1 className="text-[20px] font-bold leading-none mb-2">
              {item?.title[locale]}
            </h1>
            <img
              loading="lazy"
              src={fileUrl + item?.picture_url}
              alt="card visual"
              className="max-w-full h-auto my-2"
            />
            <p
              className="paragraph mt-4 mx-2 leading-snug"
              dangerouslySetInnerHTML={{
                __html: item?.description[locale],
              }}
            ></p>
          </div>
        ))}
      </div>
    </>
  );
};

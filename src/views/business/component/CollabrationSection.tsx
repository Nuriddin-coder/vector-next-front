import React from "react";

interface CollabrationSectionProps {
  locale: string;
  fileUrl: string | undefined;
  data: any;
  callabrationTitle: string;
}

export const CollabrationSection: React.FC<CollabrationSectionProps> = (
  props
) => {
  const { locale, fileUrl, data, callabrationTitle } = props;

  return (
    <>
      {data?.map((item: any) => {
        return (
          <section key={item?.id} className="bg-[#252525] py-[36px] lg:py-[100px]">
            <div className="container">
              <div className="lg:flex lg:mb-10">
                <h2
                  data-aos="fade-right"
                  data-aos-duration="500"
                  className="text-[24px] lg:text-[36px] mx-auto lg:max-w-[870px] text-center font-medium font-manrope text-white leading-[125%]"
                >
                  {callabrationTitle}
                </h2>
              </div>

              <div className="lg:flex flex-row-reverse gap-x-5">
                <div
                  data-aos="fade-left"
                  data-aos-duration="500"
                  className="bg-transparent lg:flex lg:flex-col lg:justify-between w-full rounded-[20px] p-4 lg:p-10"
                >
                  <div>
                    <h2 className="text-white font-normal text-[18px] lg:text-[24px] lg:font-medium mt-4 lg:mt-[16px] mb-2 lg:mb-4">
                      {item?.title[locale]}
                    </h2>
                    <p
                      className="text-Bodytext_color font-light"
                      dangerouslySetInnerHTML={{
                        __html: item?.description[locale],
                      }}
                    ></p>
                  </div>
                </div>

                <div
                  data-aos="fade-right"
                  data-aos-duration="500"
                  className="mt-6 md:mt-10 lg:m-0 w-full h-full"
                >
                  <img
                    src={fileUrl + item?.picture_url}
                    alt=""
                    className="lg:h-[513px] w-[600px] rounded-[24px]"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
};

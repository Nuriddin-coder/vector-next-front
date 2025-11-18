import React from "react";
import { CheckVerifyBlueIcon } from "@/assets/icons/check-verify-blue-icon";

interface InfosSectionType {
  locale: string;
  t: any;
  fileUrl: string | undefined;
  data: any;
  numberData: any;
  infosDeliverTitle: string;
}

export const InfosSection: React.FC<InfosSectionType> = (props) => {
  const { locale, t, fileUrl, data, numberData, infosDeliverTitle } = props;

  return (
    <>
      {data?.map((item: any) => {
        const description = item?.description[locale] || "";
        const parser = new DOMParser();
        const doc = parser.parseFromString(description, "text/html");
        const paragraphs = Array.from(doc.getElementsByTagName("p"));
        const validParagraphs = paragraphs.filter(
          (p: any) => p.textContent.trim().length > 0
        );

        const extantion = item?.picture_url.split(".").pop().toLowerCase();

        let fileType = "";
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
        return (
          <section
            key={item?.id}
            className={` bg-[#252525] pt-[36px] lg:pt-[120px]`}
          >
            <div className="container">
              <div className="mb-4 lg:mb-10">
                <h2
                  data-aos="fade-right"
                  data-aos-duration="500"
                  className="text-white text-[24px] text-center lg:text-[36px] font-medium"
                >
                  {t("infosNumberTitle")}
                </h2>
              </div>
              <div
                data-aos="fade-bottom"
                data-aos-duration="500"
                className="bg-transparent p-4 rounded-[20px] grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-x-4"
              >
                {numberData?.map((item: any) => (
                  <div
                    key={item.id}
                    className="bg-black-color border-2 border-Bodytext_color h-[100px] lg:h-full flex flex-col gap-y-2 rounded-[20px] w-full text-center py-4 lg:p-6"
                  >
                    <strong className="text-white text-[18px] font-semibold lg:text-[44px] lg:font-bold">
                      {item?.count}+
                    </strong>
                    <p className="text-[12px] lg:text-[16px] lg:pt-4 font-light text-Bodytext_color w-[140px] lg:w-full mx-auto">
                      {item?.name[locale]}
                    </p>
                  </div>
                ))}
              </div>

              {/* etkazib beruvchi sizning yaqiningizda  */}
              <div className="pt-[80px] md:pt-[100px] lg:pt-[140px] lg:pb-[160px] pb-[80px]">
                <div className="lg:mb-10">
                  <h1
                    data-aos="fade-right"
                    data-aos-duration="500"
                    className="text-white text-center text-[24px] lg:text-[28px] xl:text-[36px] font-medium"
                  >
                    {infosDeliverTitle}
                  </h1>
                </div>
                <div className="lg:flex lg:gap-x-5">
                  <div
                    data-aos="fade-right"
                    data-aos-duration="500"
                    className="p-4 lg:p-8 rounded-[20px] bg-transparent mt-5 lg:m-0"
                  >
                    <h2 className="text-[18px] lg:text-[24px] text-white">
                      {item?.title[locale]}
                    </h2>
                    <p className="text-Bodytext_color lg:text-[20px] font-light mt-2 max-w-[600px]">
                      {validParagraphs?.map((p, index) => {
                        return (
                          <span key={index} className="flex items-start mb-3">
                            <span className="mr-2 mt-2">
                              <CheckVerifyBlueIcon />
                            </span>
                            <span>{p?.textContent}</span>
                          </span>
                        );
                      })}
                    </p>
                  </div>
                  <div
                    data-aos="fade-left"
                    data-aos-duration="500"
                    className="mt-5 w-full md:mx-auto md:mt-7 md:max-w-[600px] lg:m-0"
                  >
                    {fileType === "video/mp4" ? (
                      <video
                        className="max-w-[500px] rounded-[25px] py-2 lg:max-w-[670px] w-full lg:h-[362px]"
                        src={fileUrl + item?.picture_url}
                        autoPlay
                        loop
                        muted
                        playsInline
                        disablePictureInPicture
                        controlsList="nodownload noplaybackrate nofullscreen"
                      />
                    ) : (
                      <img
                        className="rounded-[20px] max-w-[500px] object-cover lg:max-w-[670px] w-full lg:h-[362px]"
                        src={fileUrl + item?.picture_url}
                        alt=""
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
};

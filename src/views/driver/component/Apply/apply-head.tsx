import React from "react";

interface ApplyHeadProps {
  locale: string;
  becomeDriverData: any;
}

export const ApplyHead: React.FC<ApplyHeadProps> = (props) => {
  const { locale, becomeDriverData } = props;

  return (
    <>
      {becomeDriverData?.map((item: any) => {
        return (
          <div
            key={item?.id}
            className="container mx-auto max-lg:px-[60px] max-md:px-[15px] pt-[150px] max-md:pt-[120px] overflow-y-auto"
          >
            <h2
              data-aos="fade-right"
              data-aos-duration="600"
              className="heading font-bold uppercase"
            >
              {item?.title[locale]}
            </h2>
            <p
              data-aos="fade-right"
              data-aos-duration="800"
              className="paragraph font-[400px] my-[24px]"
              dangerouslySetInnerHTML={{
                __html: item?.description[locale],
              }}
            ></p>
          </div>
        );
      })}
    </>
  );
};

"use client";
import { CustomVehicle } from "@/components";
import React from "react";

interface VehicleSectionProps {
  locale: string;
  fileUrl: string | undefined;
  data?: any;
  notNullData?: any;
  vehicleTitle: string;
  vehicleNotifTitle: string;
}

export const VehicleSection: React.FC<VehicleSectionProps> = (props) => {
  const {
    locale,
    fileUrl,
    data,
    vehicleTitle,
    vehicleNotifTitle,
    notNullData,
  } = props;

  return (
    <>
      <section className="bg-Light_background py-[36px] lg:pt-[140px] lg:pb-[100px]">
        <div className="container">
          <p
            data-aos="fade-right"
            data-aos-duration="500"
            className="text-[24px] lg:text-[36px] mx-auto lg:max-w-[970px] text-center mb-5 lg:mb-[60px] font-medium text-Dark_background leading-[125%]"
          >
            {vehicleTitle}
          </p>
        </div>
        {data?.map((item: any, idx: number) => (
          <div key={idx}>
            {item?.name_id === 0 && (
              <div className="container">
                <div className="bg-Light_background lg:flex lg:gap-x-5 lg:pr-5 lg:pl-10 items-start justify-between rounded-[20px] p-4">
                  <div data-aos="fade-right" data-aos-duration="500">
                    <p className="font-normal max-w-[700px] mb-2 lg:mb-3 mt-4 text-[18px] lg:text-[24px] leading-[140%]">
                      {item?.title[locale]}
                    </p>

                    {/* Bullet points */}
                    <p
                      className="space-y-2 lg:space-y-4 mb-5"
                      dangerouslySetInnerHTML={{
                        __html: item?.description[locale],
                      }}
                    ></p>
                  </div>

                  {/* Vehicle image */}
                  <img src={fileUrl + item?.picture_url} alt="" />
                </div>
              </div>
            )}
          </div>
        ))}
        {notNullData && (
          <CustomVehicle
            locale={locale}
            fileUrl={fileUrl}
            dynamicData={notNullData}
            vehicleNotifTitle={vehicleNotifTitle}
          />
        )}
      </section>
    </>
  );
};

{
  /*
  
   <CustomVehicle
          locale={locale}
          fileUrl={fileUrl}
          dynamicData={notNullData}
          vehicleNotifTitle={vehicleNotifTitle}
        />
  
  */
}

"use client";
import { hoc } from "@/utils";
import React from "react";
import { useInterCityProps } from "../props/useInterCityProps";
import { DownloadSeciton, FaqAccodrion, MainLoader } from "@/components";
import {
  CollabrationSection,
  FormRequestSection,
  InfosSection,
  MainHeroSection,
} from "../component";
import { VehicleSection } from "../component/VehicleSection";

export const InterCity = hoc(useInterCityProps, (props) => {
  const {
    t,
    locale,
    fileUrl,
    isFetching,
    faqData,
    getInterCityDataByOrderNums,
    AmbulanceNumbersData,
    dataNotNull,
  } = props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <MainHeroSection
            data={getInterCityDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <InfosSection
            data={getInterCityDataByOrderNums([2])}
            numberData={AmbulanceNumbersData}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
            infosDeliverTitle={t("infosAmbulanceTitle")}
          />

          <VehicleSection
            notNullData={dataNotNull}
            locale={locale}
            fileUrl={fileUrl}
            vehicleTitle={t("ambulanceVehicleTitle")}
            vehicleNotifTitle={t("vipVehicleNotifTitle")}
          />

          <CollabrationSection
            data={getInterCityDataByOrderNums([20])}
            locale={locale}
            fileUrl={fileUrl}
            callabrationTitle={t("ambulanceCollabrationTitle")}
          />

          <FormRequestSection t={t} />

          <FaqAccodrion data={faqData} locale={locale} t={t} />

          <DownloadSeciton
            data={getInterCityDataByOrderNums([8])}
            dataSecond={getInterCityDataByOrderNums([9])}
            fileUrl={fileUrl}
            t={t}
            locale={locale}
          />
        </>
      )}
    </div>
  );
});

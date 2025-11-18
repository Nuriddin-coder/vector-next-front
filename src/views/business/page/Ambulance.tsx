"use client";
import { hoc } from "@/utils";
import React from "react";
import { DownloadSeciton, FaqAccodrion, MainLoader } from "@/components";
import {
  CollabrationSection,
  FormRequestSection,
  InfosSection,
  MainHeroSection,
} from "../component";
import { useAmbulanceProps } from "../props/useAmbulanceProps";
import { VehicleSection } from "../component/VehicleSection";

export const Ambulance = hoc(useAmbulanceProps, (props) => {
  const {
    locale,
    fileUrl,
    isFetching,
    faqData,
    getAmbulanceDataByOrderNums,
    BusinessNumbersData,
    t,
  } = props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <MainHeroSection
            data={getAmbulanceDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <InfosSection
            data={getAmbulanceDataByOrderNums([2])}
            numberData={BusinessNumbersData}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
            infosDeliverTitle={t("infosAmbulanceTitle")}
          />

          <VehicleSection
            data={getAmbulanceDataByOrderNums([3])}
            locale={locale}
            fileUrl={fileUrl}
            vehicleTitle={t("ambulanceVehicleTitle")}
            vehicleNotifTitle={t("vipVehicleNotifTitle")}
          />

          <CollabrationSection
            data={getAmbulanceDataByOrderNums([4])}
            locale={locale}
            fileUrl={fileUrl}
            callabrationTitle={t("ambulanceCollabrationTitle")}
          />

          <FormRequestSection t={t} />

          <FaqAccodrion data={faqData} locale={locale} t={t} />

          <DownloadSeciton
            data={getAmbulanceDataByOrderNums([5])}
            dataSecond={getAmbulanceDataByOrderNums([6])}
            fileUrl={fileUrl}
            t={t}
            locale={locale}
          />
        </>
      )}
    </div>
  );
});

"use client";
import { DownloadSeciton, FaqAccodrion, MainLoader } from "@/components";
import React from "react";
import {
  CollabrationSection,
  FormRequestSection,
  InfosSection,
  MainHeroSection,
} from "../component";
import { VehicleSection } from "../component/VehicleSection";
import { hoc } from "@/utils";
import { useVehicleProps } from "../props/useVehicleProps";

export const Vehicles = hoc(useVehicleProps, (props) => {
  const {
    t,
    locale,
    fileUrl,
    isFetching,
    faqData,
    getVehicleDataByOrderNums,
    VehicleNumbersData,
    dataNotNull,
  } = props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <MainHeroSection
            data={getVehicleDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <InfosSection
            data={getVehicleDataByOrderNums([2])}
            numberData={VehicleNumbersData}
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
            data={getVehicleDataByOrderNums([6])}
            locale={locale}
            fileUrl={fileUrl}
            callabrationTitle={t("ambulanceCollabrationTitle")}
          />

          <FormRequestSection t={t} />

          <FaqAccodrion data={faqData} locale={locale} t={t} />

          <DownloadSeciton
            data={getVehicleDataByOrderNums([7])}
            dataSecond={getVehicleDataByOrderNums([8])}
            fileUrl={fileUrl}
            t={t}
            locale={locale}
          />
        </>
      )}
    </div>
  );
});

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
import { useBusProps } from "../props/useBusProps";

export const Bus = hoc(useBusProps, (props) => {
  const {
    t,
    locale,
    fileUrl,
    isFetching,
    faqData,
    getBusDataByOrderNums,
    BusNumbersData,
    dataNotNull,
  } = props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <MainHeroSection
            data={getBusDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <InfosSection
            data={getBusDataByOrderNums([2])}
            numberData={BusNumbersData}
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
            data={getBusDataByOrderNums([5])}
            locale={locale}
            fileUrl={fileUrl}
            callabrationTitle={t("ambulanceCollabrationTitle")}
          />

          <FormRequestSection t={t} />

          <FaqAccodrion data={faqData} locale={locale} t={t} />

          <DownloadSeciton
            data={getBusDataByOrderNums([6])}
            dataSecond={getBusDataByOrderNums([7])}
            fileUrl={fileUrl}
            t={t}
            locale={locale}
          />
        </>
      )}
    </div>
  );
});

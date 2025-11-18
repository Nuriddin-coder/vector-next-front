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
import { useTaxiProps } from "../props/useTaxiProps";

export const TaxiPage = hoc(useTaxiProps, (props) => {
  const {
    t,
    locale,
    fileUrl,
    isFetching,
    faqData,
    getTaxiDataByOrderNums,
    TaxiNumbersData,
    dataNotNull,
  } = props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <MainHeroSection
            data={getTaxiDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <InfosSection
            data={getTaxiDataByOrderNums([2])}
            numberData={TaxiNumbersData}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
            infosDeliverTitle={t("infosDeliverTitle")}
          />

          <VehicleSection
            notNullData={dataNotNull}
            locale={locale}
            fileUrl={fileUrl}
            vehicleTitle={t("deliveryVehicleTitle")}
            vehicleNotifTitle={t("vipVehicleNotifTitle")}
          />

          <CollabrationSection
            data={getTaxiDataByOrderNums([20])}
            locale={locale}
            fileUrl={fileUrl}
            callabrationTitle={t("taxiCollabrationTitle")}
          />

          <FormRequestSection t={t} />

          <FaqAccodrion data={faqData} locale={locale} t={t} />

          <DownloadSeciton
            data={getTaxiDataByOrderNums([8])}
            dataSecond={getTaxiDataByOrderNums([9])}
            fileUrl={fileUrl}
            t={t}
            locale={locale}
          />
        </>
      )}
    </div>
  );
});

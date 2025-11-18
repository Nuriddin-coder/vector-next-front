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
import { useVipProps } from "../props/useVipProps";

export const Vip = hoc(useVipProps, (props) => {
  const {
    t,
    locale,
    fileUrl,
    isFetching,
    faqData,
    getVipDataByOrderNums,
    VipNumbersData,
    dataNotNull,
  } = props;

  return (
    <div>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <MainHeroSection
            data={getVipDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <InfosSection
            data={getVipDataByOrderNums([2])}
            numberData={VipNumbersData}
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
            data={getVipDataByOrderNums([20])}
            locale={locale}
            fileUrl={fileUrl}
            callabrationTitle={t("ambulanceCollabrationTitle")}
          />

          <FormRequestSection t={t} />

          <FaqAccodrion data={faqData} locale={locale} t={t} />

          <DownloadSeciton
            data={getVipDataByOrderNums([5])}
            dataSecond={getVipDataByOrderNums([6])}
            fileUrl={fileUrl}
            t={t}
            locale={locale}
          />
        </>
      )}
    </div>
  );
});

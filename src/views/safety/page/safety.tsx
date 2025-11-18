"use client";
import { hoc } from "@/utils";
import React from "react";
import { useSafetyProps } from "../props/useSafetyProps";
import { MainLoader } from "@/components";
import { Head } from "../component/head";
import { CareCard } from "../component/care-card";

export const Safety = hoc(useSafetyProps, (props) => {
  const { isLoading, getDataByOrderNums, locale, fileUrl } = props;
  return (
    <div>
      {isLoading ? (
        <MainLoader />
      ) : (
        <>
          <Head
            data={getDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <CareCard
            data={getDataByOrderNums([3, 4, 5, 6, 7])}
            locale={locale}
            fileUrl={fileUrl}
          />
        </>
      )}
    </div>
  );
});

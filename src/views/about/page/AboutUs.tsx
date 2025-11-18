"use client";
import React from "react";
import {
  AboutHero,
  AboutNumbers,
  AboutOpinions,
  AboutTools,
  AboutValue,
} from "../component";
import { hoc } from "@/utils";
import { useAboutProps } from "../props/useAboutProps";
import { MainLoader, NavigateHeading } from "@/components";
import { FormRequestSection } from "@/views/business/component";

export const AboutUs = hoc(useAboutProps, (props) => {
  const { t, getData, isFetching, locale, fileUrl } = props;

  return (
    <>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <NavigateHeading t={t} title="about.title" />
          <AboutHero data={getData([1])} locale={locale} fileUrl={fileUrl} />
          <AboutNumbers t={t} />
          <AboutTools
            data={getData([2, 3, 4])}
            locale={locale}
            fileUrl={fileUrl}
            t={t}
          />
          <AboutValue
            data={getData([5])}
            fileUrl={fileUrl}
            locale={locale}
            t={t}
          />
          <AboutOpinions />
          <FormRequestSection t={t} />
        </>
      )}
    </>
  );
});

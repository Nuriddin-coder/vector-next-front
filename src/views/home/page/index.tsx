"use client";
import { hoc } from "@/utils";
import { useHomePageProps } from "@/views/home/props";
import { MainRady, MainSwiper } from "../component";
import {
  ComponentSectionFirst,
  ComponentSectionSecond,
  DownloadSeciton,
  MainLoader,
  scrollToTop,
} from "@/components";

export const HomePage = hoc(useHomePageProps, (props) => {
  const { componentLoading, locale, fileUrl, t, getDataByOrderNums } = props;

  return (
    <main className="overflow-hidden">
      {componentLoading ? (
        <MainLoader />
      ) : (
        <>
          <ComponentSectionFirst
            data={getDataByOrderNums([1])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([2])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <MainRady
            data={getDataByOrderNums([3])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([5])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionFirst
            data={getDataByOrderNums([6])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <MainSwiper />

          <ComponentSectionFirst
            data={getDataByOrderNums([7])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([8])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionFirst
            data={getDataByOrderNums([9])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([4])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionFirst
            data={getDataByOrderNums([10])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionSecond
            data={getDataByOrderNums([11])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <ComponentSectionFirst
            data={getDataByOrderNums([12])}
            locale={locale}
            fileUrl={fileUrl}
            scrollToTop={scrollToTop}
          />

          <DownloadSeciton
            data={getDataByOrderNums([15])}
            dataSecond={getDataByOrderNums([16])}
            fileUrl={fileUrl}
            locale={locale}
            t={t}
          />
        </>
      )}
    </main>
  );
});

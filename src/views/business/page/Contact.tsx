"use client";
import { hoc } from "@/utils";
import { useContactProps } from "../props/useContactProps";
import { MainLoader } from "@/components";
import { ContactMain } from "../component/ContactMain";
import { FormRequestSection } from "../component";

export const Contact = hoc(useContactProps, (props) => {
  const { locale, fileUrl, isFetching, getDataByOrderNums, t } = props;

  return (
    <>
      {isFetching ? (
        <MainLoader />
      ) : (
        <>
          <ContactMain
            data={getDataByOrderNums([1])}
            thirdData={getDataByOrderNums([2])}
            secondData={getDataByOrderNums([3, 4, 5])}
            locale={locale}
            fileUrl={fileUrl}
          />

          <FormRequestSection t={t} />
        </>
      )}
    </>
  );
});

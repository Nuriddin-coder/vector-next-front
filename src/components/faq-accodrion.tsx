"use client";
import React, { useState } from "react";
import { MainAccordion } from "@/components";

export interface MainAccordionType {
  data: any;
  locale: string;
  openItems?: string[];
  setOpenItems?: React.Dispatch<React.SetStateAction<boolean>>;
  toggleItem?: (id: string) => void;
  t?: any;
}

export const FaqAccodrion: React.FC<MainAccordionType> = (props) => {
  const { data: faqData, locale, t } = props;

  const [openItems, setOpenItems] = useState([""]);
  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="pt-[36px] lg:py-[120px] bg-white">
      <div className="container">
        <div className="lg:flex lg:mb-10">
          <p
            data-aos="fade-right"
            data-aos-duration="500"
            className="text-[24px] lg:text-[36px] pb-5 mx-auto lg:max-w-[670px] font-medium text-Dark_background leading-[125%]"
          >
            {t("faqTitle")}
          </p>
        </div>
        <MainAccordion
          data={faqData}
          locale={locale}
          openItems={openItems}
          toggleItem={toggleItem}
        />
      </div>
    </section>
  );
};

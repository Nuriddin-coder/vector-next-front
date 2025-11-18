import React from "react";

import { ChervonUpIcon } from "@/assets/icons/chervon-up-icon";
import { ChervonDownIcon } from "@/assets/icons/chervon-down-icon";
import { MainAccordionType } from "./faq-accodrion";
import { Locale } from "@/types/home";

export const MainAccordion: React.FC<MainAccordionType> = (props) => {
  const { data, locale, toggleItem, openItems } = props;

  return (
    <div className="flex flex-col lg:px-[115px] gap-4">
      {data?.map((item: any) => (
        <div
          data-aos="fade-left"
          data-aos-duration="500"
          key={item.id}
          className="bg-Clrfafa rounded-xl overflow-hidden"
        >
          <button
            onClick={() => toggleItem && toggleItem(item.id)}
            className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
            aria-expanded={openItems?.includes(item.id)}
          >
            <h3 className="text-[14px] lg:text-[20px] font-normal max-w-[1500px] text-Dark_background">
              {item?.title[locale as Locale]}
            </h3>
            {openItems && openItems.includes(item.id) ? (
              <ChervonUpIcon />
            ) : (
              <ChervonDownIcon />
            )}
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openItems && openItems.includes(item.id)
                ? "max-h-96 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-4 pb-4 text-Bodytext_color">
              {item?.content[locale as Locale]}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
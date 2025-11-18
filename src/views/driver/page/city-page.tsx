"use client";
import React from "react";
import { hoc } from "@/utils";
import { useCityProps } from "../props/useCityProps";

import { IoSearchOutline } from "react-icons/io5";
import { Link, scrollToTop } from "@/components";
import { Skeleton } from "antd";

export const CityPage = hoc(useCityProps, (props) => {
  const {
    t,
    searchTerm,
    handleSearchChange,
    data,
    isFetching,
    locale,
  } = props;

  return (
    <div className="container mt-[160px] px-[120px] max-lg:px-[70px] max-md:px-[15px] max-md:mt-[90px] mb-[190px]">
      <div className="flex items-center justify-center border-b-[1px] border-[#523BE4]">
        <input
          type="text"
          placeholder={t("city.findYourCity")}
          className="placeholder:text-[#523BE4] max-md:heading max-md:py-[12px] placeholder:opacity-50 w-full text-[37px] font-[700] leading-[45px] py-[17px] focus:outline-none text-[#523BE4]"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <IoSearchOutline className="text-[37px] text-[#523BE4] max-md:heading" />
      </div>

      <div className="grid grid-cols-5 gap-[50px] h-[250px] mt-[64px] max-lg:grid-cols-4 max-md:grid-cols-2 max-md:gap-[40px] max-md:mt-[40px]">
        {data?.map((region: any) => {
          return (
            <>
              {isFetching ? (
                <Skeleton
                  active
                  paragraph={{ rows: 0 }}
                  style={{ width: "450px" }}
                />
              ) : (
                <div key={region.id} className="p-2">
                  <Link
                    onClick={scrollToTop}
                    href={`/driver/drivercities/citiesinfo/${region.order_num}?id=${region.id}`}
                  >
                    <h1 className="paragraph font-[400] leading-[20px] cursor-pointer hover:text-[#523BE4] transition-all duration-150">
                      {region?.name[locale] || ""}
                    </h1>
                  </Link>
                </div>
              )}
            </>
          );
        })}
      </div>
    </div>
  );
});

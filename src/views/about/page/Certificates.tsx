"use client";
import { Pagination } from "antd";
import React from "react";
import { MainLoader, NavigateHeading } from "@/components";
import { CertificateCard } from "../component";
import { hoc } from "@/utils";
import { useCertificatesProps } from "../props/useCertificatesProps";

import NoData from "../../../assets/images/about/folder.png";
import Image from "next/image";

export const Certificates = hoc(useCertificatesProps, (props) => {
  const {
    t,
    currentPage,
    setCurrentPage,
    customItemRender,
    data,
    total,
    totalPages,
    isFetching,
  } = props;

  return (
    <div className="container pb-[100px] lg:pb-[120px]">
      <NavigateHeading t={t} title="about.certificates.title" />

      <div>
        <h1 className="lg:text-[44px] pb-[48px] text-[30px] font-bold text-Dark_background leading-[130%]">
          {t("about.certificates.title")}
        </h1>
      </div>

      {isFetching ? (
        <MainLoader />
      ) : data?.data && data.data.length > 0 ? (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.data.map((item: any) => (
              <CertificateCard key={item.id} item={item} />
            ))}
          </div>

          {total > 0 && totalPages > 1 && (
            <div className="flex justify-center mt-[48px]">
              <Pagination
                current={currentPage}
                onChange={(page) => setCurrentPage(page)}
                showSizeChanger={false}
                total={total}
                pageSize={9}
                itemRender={customItemRender}
              />
            </div>
          )}
        </>
      ) : (
        <>
          <p className="text-center font-bold text-[20px] lg:text-[24px] lg:pt-[100px]">
            {t("noData")}
          </p>
        </>
      )}
    </div>
  );
});

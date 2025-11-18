"use client";
import React from "react";

/// Hook's:
import { hoc } from "@/utils";
import { useVacanciesProps } from "../props/useVacanciesProps";

/// Component's:
import {
  CustomDialog,
  MainLoader,
  NavigateHeading,
  SmoothSlideBtns,
} from "@/components";
import { Pagination } from "antd";
import { VacanciesSubmitForm } from "../component";

/// Icon's:
import { ApplyIcon } from "@/assets/icons/apply-icon";

/// Image's:
import Image from "next/image";
import { fileUrl } from "@/constants/data";
import { Locale } from "@/types/home";

export const Vacancies = hoc(useVacanciesProps, (props) => {
  const {
    t,
    handleApplyClick,
    selectedCategory,
    setSelectedCategory,
    filteredJobs,
    openDialog,
    setCurrentPage,
    currentPage,
    customItemRender,
    setOpenDialog,
    pagination,
    isFetching,
    error,
    retryCount,
    handleRetry,
    locale,
    vacId,
  } = props;

  const TAB_CATEGORIES = [
    "all",
    "backendDeveloper",
    "frontendDeveloper",
    "hr",
    "design",
    "copyWriter",
    "pm",
  ];

  return (
    <div className="container pb-[48px]">
      <NavigateHeading t={t} title="about.vacancies.title" />

      <h1 className="lg:text-[44px] pb-[48px] text-[30px] font-bold text-Dark_background leading-[130%]">
        {t("about.vacancies.title")}
      </h1>

      <div>
        <SmoothSlideBtns
          langForText="about.vacancies."
          t={t}
          className="lg:mb-9 mb-4"
          item={TAB_CATEGORIES}
          setSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
        />

        <div className="relative grid grid-cols-1 min-h-[600px] md:grid-cols-2 gap-6">
          {isFetching ? (
            <div className="w-full flex items-center justify-center">
              <MainLoader />
            </div>
          ) : error ? (
            <div className="col-span-full text-center py-8">
              <div className="max-w-md mx-auto">
                <div className="text-red-500 text-lg mb-4">
                  {retryCount > 0
                    ? `Retrying... (${retryCount}/3)`
                    : "Error loading vacancies"}
                </div>
                <p className="text-gray-600 mb-4">
                  {retryCount > 0
                    ? "Attempting to reconnect to the server..."
                    : "Unable to load vacancies at the moment. Please check your connection and try again."}
                </p>
                {retryCount === 0 && (
                  <button
                    onClick={handleRetry}
                    className="bg-Primary_app text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
                  >
                    {t("tryAgain")}
                  </button>
                )}
              </div>
            </div>
          ) : filteredJobs?.length ? (
            <>
              {filteredJobs.map((job) => {
                return (
                  <div
                    key={job.id}
                    className="group transition-all h-[180px] duration-200 hover:shadow-[0_10px_40px_0_rgba(169,169,169,0.12)] bg-white rounded-[28px] border border-Clr_efef px-5 py-3 flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-x-4 mb-4">
                      <Image
                        src={fileUrl + job?.picture_url}
                        alt={`Vacancy Image`}
                        width={60}
                        height={60}
                        loading="lazy"
                        className="md:w-[60px] md:h-[60px] w-[40px] h-[40px] object-cover rounded-[16px]"
                      />
                      <div>
                        <h2 className="text-[16px] lg:text-[18px] font-semibold text-Dark_background">
                          {job?.title[locale as Locale]}
                        </h2>
                        <div className="flex flex-wrap gap-x-3 text-[14px] text-gray-600 mt-1">
                          <span>{job?.level}</span>
                          <span>{job?.experience}</span>
                          <span>{t(job?.type)}</span>
                          {job?.salary && <span>{job?.salary}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500 mt-auto pt-4 border-t border-gray-100">
                      <div className="flex gap-4">
                        <span className="text-[14px] md:text-[16px]">
                          {job?.date}
                        </span>
                        {job?.views && (
                          <span className="text-[14px] md:text-[16px]">
                            Views: {job?.views}
                          </span>
                        )}
                      </div>
                      <button
                        className="text-prm group-hover:bg-prm duration-200 flex items-center gap-x-2 group-hover:text-white rounded-full px-4 py-2 transition-colors group"
                        onClick={() => handleApplyClick(job?.id)}
                      >
                        {t("about.vacancies.apply")}
                        <ApplyIcon />
                      </button>
                    </div>
                  </div>
                );
              })}
            </>
          ) : (
            <div className="absolute left-0 right-0 top-[100px] text-center mx-auto text-gray-500 text-[16px] font-bold lg:text-[24px] ">
              {t("noData")}
            </div>
          )}
        </div>
      </div>

      {pagination.total > 0 && pagination.total_pages > 1 && (
        <div className="flex justify-center mt-[48px]">
          <Pagination
            current={currentPage}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
            total={pagination.total}
            pageSize={pagination.limit}
            itemRender={customItemRender}
          />
        </div>
      )}

      {openDialog && (
        <CustomDialog
          open={openDialog}
          onOpenChange={setOpenDialog}
          title={t("submitApplication")}
        >
          <div>
            <VacanciesSubmitForm
              t={t}
              setOpenDialog={setOpenDialog}
              vacancyId={vacId}
            />
          </div>
        </CustomDialog>
      )}
    </div>
  );
});

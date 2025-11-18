"use client";
import { Modal } from "antd";
import _ from "lodash";
import React, { useEffect, useState } from "react";

interface ModalType {
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  parametrs: any;
  locale: string;
  t: any;
}

export const ParametrModal: React.FC<ModalType> = (props) => {
  const { open, setOpen, parametrs, locale, t } = props;
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (open !== undefined) {
      setIsModalOpen(open);
    }
  }, [open]);

  const handleCencel = () => {
    setIsModalOpen(false);
    if (setOpen) setOpen(false);
  };

  const data = parametrs?.parameters?.map((i: any) => i) || [];

  return (
    <Modal
      centered
      open={isModalOpen}
      onCancel={handleCencel}
      footer={null}
      getContainer={false}
      className="modal-radius"
      width={{
        xs: "90%",
        sm: "80%",
        md: "60%",
        lg: "60%",
        xl: "39%",
        xxl: "31%",
      }}
    >
      <div>
        <h1 className="text-[18px] py-1 mx-2 md:text-[20px] text-black-color font-semibold border-b border-Input_border w-full">
          {t("materials")}
        </h1>
        <div className="py-5 px-2 grid md:grid-cols-2 gap-x-[50px] gap-y-3 md:gap-y-5">
          {data.map((item: any, idx: number) => {
            const value = item[locale] || "";
            const dashMatch = value.match(/^(.*?)(?:\s*[-–]\s*)(.*)$/);
            let beforeDash = value;
            let afterDash = "";
            if (dashMatch) {
              beforeDash = dashMatch[1];
              afterDash = dashMatch[2];
            }
            return (
              <div
                key={idx}
                className="text-[16px] flex flex-col leading-[20px] gap-x-[6px]"
              >
                <p>{beforeDash}</p>
                {afterDash && (
                  <span className="text-Bodytext_color whitespace-nowrap">
                    {" "}
                    {t("capacity")} - {afterDash}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};

"use client";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { message } from "antd";
import Aos from "aos";
import { UploadOutlined, CloseCircleTwoTone } from "@ant-design/icons";
import { fileUrl } from "@/constants/data";
import { useTranslations } from "next-intl";
import { httpClient } from "@/utils";
import { Upload } from "@/components";

export const RequestForm = ({ formType }: any) => {
  const t = useTranslations();
  const [filePreview, setFilePreview] = useState<any>(null);
  const regex = /^\+998\d{2}\d{7}$/;

  const { mutate } = Upload();

  const formik = useFormik({
    initialValues: {
      name: "",
      phone_number: "+998",
      email: "",
      company_name: "",
      source: "",
      message: "",
    },
    validate: (values) => {
      const errors = {} as any;
      if (!values.name.trim()) {
        errors.name = t("businesscontact.validation.full_name_required");
      }
      if (!regex.test(values.phone_number)) {
        errors.phone_number = t("businesscontact.validation.phone_required");
      } else if (!/^\+998\d{2}\d{7}$/.test(values.phone_number)) {
        errors.phone_number = t("businesscontact.validation.phone_invalid");
      }
      if (!values.message.trim()) {
        errors.message = t("businesscontact.validation.message_required");
      }
      return errors;
    },
    onSubmit: (values) => {
      // console.log("Form values:", values);
      const transformNumber = {
        ...values,
        form_type: formType || 2,
      };

      try {
        httpClient.post("/forms", transformNumber).then((res) => {
          message.success(t("businesscontact.success"));
          formik.resetForm();
          setFilePreview(null);
        });
      } catch (error: any) {
        message.error(error);
        console.log(error);
      }
    },
  });


  const handleFileChange = (event: any) => {
    console.log(event, "event");
    try {
      const file = event?.target?.files?.[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);

      mutate(formData, {
        onSuccess: (res: any) => {
          formik.setFieldValue("source", res?.data?.Url);
          setFilePreview(URL.createObjectURL(file));
          message.success(res?.data?.Message);
        },
        onError: (err: any) => {
          message.error("File upload failed");
          console.error(err);
        },
      });
    } catch (error) {
      message.error("Error processing file");
      console.error(error);
    }
  };

  const handleFileUpload = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/* application/pdf";
    fileInput.onchange = (event: any) => handleFileChange(event);
    fileInput.click();
  };

  useEffect(() => {
    Aos.init();
  }, []);

  return (
    <div className="pt-4">
      <div className=" mx-auto">
        <h3
          data-aos="fade-right"
          data-aos-duration="700"
          className="heading font-bold leading-[32px] text-center md:text-left mb-4"
        >
          {t("businesscontact.talktosales.title")}
        </h3>
        <p
          data-aos="fade-right"
          data-aos-duration="700"
          className="paragraph font-bold text-center md:text-left my-4"
        >
          {t("businesscontact.talktosales.description")}
        </p>
        <form onSubmit={formik.handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 focus-within:border-blue-500">
            <input
              type="text"
              name="name"
              placeholder={t("businesscontact.talktosales.form.name")}
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`p-4 rounded-[12px] h-[40px] w-full focus-within:border-blue-500 bg-white outline-none border-2 border-gray-500 transition-all duration-200`}
            />
            <input
              // addonBefore="+998"
              type="text"
              name="phone_number"
              placeholder={t("businesscontact.talktosales.form.phone")}
              value={formik.values.phone_number}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              height={40}
              className={`p-4 rounded-[12px] h-[40px] w-full focus-within:border-blue-500 bg-white outline-none border-2 border-gray-500 transition-all duration-200`}
            />
          </div>

          <textarea
            name="message"
            rows={4}
            placeholder={t("businesscontact.talktosales.form.message_required")}
            value={formik.values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`p-4 rounded-[12px] w-full focus-within:border-blue-500 bg-white outline-none border-2 border-gray-500 transition-all duration-200`}
          ></textarea>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="w-1/2 p-2 border border-dashed rounded flex justify-center items-center"
              onClick={handleFileUpload}
            >
              {!formik?.values?.source && (
                <UploadOutlined className="text-2xl mb-2" />
              )}
              {formik?.values?.source && (
                <div>
                  <a
                    onClick={(e) => e.stopPropagation()}
                    data-aos="fade-right"
                    href={`${fileUrl}${formik?.values?.source}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {t("link")}
                  </a>{" "}
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      formik.setFieldValue("source", "");
                    }}
                  >
                    <CloseCircleTwoTone />
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="text-center md:text-left">
            <button type="submit" className="button mt-4">
              {t("businesscontact.talktosales.button")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

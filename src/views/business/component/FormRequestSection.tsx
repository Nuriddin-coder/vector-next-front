"use client";
import { Input, Form, message } from "antd";
import { useEffect, useRef } from "react";
import { UserIcon } from "@/assets/icons/user-icon";
import { RequestEmailIcon } from "@/assets/icons/request-email-icon";
import { RequestPhoneIcon } from "@/assets/icons/request-phone-icon";
import { RequestCompanyIcon } from "@/assets/icons/request-company-icon";
import { UploadeIcon } from "@/assets/icons/uploade-icon";
import { OutlineArrowIcon } from "@/assets/icons/outline-arrow-icon";
import AOS from "aos";
import { FormatPhoneNumber, PrimaryBtn, Spinner } from "@/components";
import { useFormRequest } from "@/hooks/useFormRequest";

export const FormRequestSection = ({ t }: any) => {
  const [form] = Form.useForm();
  const fileInputRef = useRef<any>(null);

  const {
    uploadFile,
    submitForm,
    clearFile,
    fileName,
    isPending,
    getFileAcceptTypes,
  } = useFormRequest({
    endpoint: "/forms",
    successMessage: t("businesscontact.success"),
    onSuccess: () => {
      form.resetFields();
      clearFile();
    },
    fileUploadSuccessMessage: "File uploaded successfully",
    fileUploadErrorMessage: "File upload failed",
  });

  // Set initial value for phone number field
  useEffect(() => {
    form.setFieldsValue({
      phone_number: "+998 ",
    });
  }, [form]);

  // Format phone number as 99 999 99 99 while preserving +998 prefix

  // Normalize phone number for submission (remove spaces)
  const normalizePhoneNumber = (value: string) => {
    if (!value) return value;
    return value.replace(/\s/g, "");
  };

  const handleFileChange = async (event: any) => {
    try {
      // Validate event and files
      if (!event?.target?.files || event.target.files.length === 0) {
        message.error("Please select a file");
        return;
      }

      const file = event.target.files[0];
      const result = await uploadFile(file);

      if (result.success && result.url) {
        form.setFieldValue("source", result.url);
      }
    } catch (error) {
      console.error("File upload error:", error);
      message.error("Error processing file upload");
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const clearFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    clearFile();
    form.setFieldValue("source", "");
  };

  const finishValues = async (values: any) => {
    const finishData = {
      ...values,
      phone_number: normalizePhoneNumber(values.phone_number),
      form_type: 2,
    };

    const result = await submitForm(finishData);
    if (result.success) {
      clearFileInput();
    }
  };

  const finishFailed = (errorInfo: any) => {
    console.error("Form submission failed:", errorInfo);
  };

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section className="bg-white rounded-t-[36px] lg:rounded-t-[100px] pt-[36px] mb-10">
      <div className="container">
        <div className="lg:flex lg:mb-10">
          <h1 className="text-[23px] mx-auto lg:max-w-[541px] lg:text-[36px] font-medium font-manrope text-Dark_background leading-[140%]">
            {t("formTitle")}
          </h1>
        </div>
        {/* Form Section */}
        <div
          data-aos="fade-left"
          data-aos-duration="500"
          className="bg-white px-7 pt-6 pb-1 rounded-[20px] border border-Input_border lg:w-full"
        >
          <Form
            form={form}
            onFinish={finishValues}
            onFinishFailed={finishFailed}
            autoComplete="off"
            name="business-request-form"
            layout="vertical"
          >
            <div className="md:flex items-center md:gap-x-6 lg:w-full">
              <div className="md:w-full">
                {/* Name */}
                <Form.Item
                  style={{ marginBottom: 10 }}
                  name="name"
                  label={t("name")}
                  className="leading-none"
                  rules={[{ required: true, message: t("required.name") }]}
                >
                  <Input
                    style={{ padding: 10, borderRadius: 12 }}
                    placeholder={t("enterName")}
                    prefix={<UserIcon />}
                  />
                </Form.Item>

                {/* Phone */}
                <Form.Item
                  style={{ marginBottom: 10 }}
                  name="phone_number"
                  label={t("enterPhone")}
                  rules={[{ required: true, message: t("required.phone") }]}
                  getValueFromEvent={(e) => {
                    const value = e.target.value;
                    return FormatPhoneNumber(value);
                  }}
                  normalize={FormatPhoneNumber}
                >
                  <Input
                    style={{ padding: 10, borderRadius: 12 }}
                    placeholder="+998 99 999 99 99"
                    prefix={<RequestPhoneIcon />}
                    maxLength={17} // +998 + space + 99 + space + 999 + space + 99 + space + 99
                  />
                </Form.Item>

                {/* Email */}
                <Form.Item
                  style={{ marginBottom: 10 }}
                  name="email"
                  label={t("enterEmail")}
                  rules={[
                    {
                      required: true,
                      type: "email",
                      message: t("required.email"),
                    },
                  ]}
                >
                  <Input
                    style={{ padding: 10, borderRadius: 12 }}
                    placeholder={t("enterEmail")}
                    prefix={<RequestEmailIcon />}
                  />
                </Form.Item>

                {/* CompanyName */}
                <Form.Item
                  style={{ marginBottom: 10 }}
                  name="company_name"
                  label={t("enterCompanyName")}
                  rules={[{ required: true, message: t("required.company") }]}
                >
                  <Input
                    style={{ padding: 10, borderRadius: 12 }}
                    placeholder={t("enterCompanyName")}
                    prefix={<RequestCompanyIcon />}
                  />
                </Form.Item>
              </div>

              <div className="md:w-full">
                {/* Description */}
                <Form.Item
                  style={{ marginBottom: 10 }}
                  name="description"
                  label={t("description")}
                  rules={[
                    { required: true, message: t("required.description") },
                  ]}
                >
                  <Input.TextArea
                    rows={5}
                    style={{ paddingBottom: 95, borderRadius: 12 }}
                    placeholder={t("enterDescription")}
                  />
                </Form.Item>

                {/* File Uploade */}
                <Form.Item
                  style={{ marginBottom: 15 }}
                  name="source"
                  label={t("file")}
                  rules={[{ required: true, message: t("required.file") }]}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-1 md:mb-[2px]">
                      <Input
                        placeholder={fileName || t("uploadFile")}
                        value={fileName}
                        readOnly
                        style={{
                          padding: 10,
                          borderRadius: 12,
                          cursor: "pointer",
                          backgroundColor: fileName ? "#f0f8ff" : "white",
                        }}
                        classNames={{
                          input: "cursor-pointer",
                        }}
                        onClick={handleButtonClick}
                        suffix={
                          fileName && (
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                clearFileInput();
                              }}
                              style={{ cursor: "pointer", color: "#ff4d4f" }}
                            >
                              ✕
                            </span>
                          )
                        }
                      />
                      <input
                        type="file"
                        style={{ display: "none" }}
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept={getFileAcceptTypes()}
                        multiple={false}
                      />
                    </div>

                    <span
                      className={`p-[14px] cursor-pointer rounded-[12px] ${
                        isPending ? "bg-gray-300" : "bg-Secondary"
                      }`}
                      onClick={isPending ? undefined : handleButtonClick}
                      style={{ opacity: isPending ? 0.6 : 1 }}
                    >
                      {isPending ? (
                        <Spinner
                          className={"p-[8.5px] border-Primary_app border-2"}
                        />
                      ) : (
                        <UploadeIcon />
                      )}
                    </span>
                  </div>
                </Form.Item>
              </div>
            </div>

            <Form.Item>
              <PrimaryBtn
                className={`ml-auto`}
                type={"submit"}
                iconRight={OutlineArrowIcon}
              >
                {t("submit")}
              </PrimaryBtn>
            </Form.Item>
          </Form>
        </div>
      </div>
    </section>
  );
};

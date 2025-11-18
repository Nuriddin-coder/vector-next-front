"use client";
import { useState } from "react";
import { Form, message } from "antd";

import { DeleteRedIcon } from "@/assets/icons/delete-red-icon";
import { FileIcon } from "@/assets/icons/file-icon";
import { FormatPhoneNumber, PrimaryBtn, Spinner, Upload } from "@/components";
import { httpClient } from "@/utils";

interface VacanciesSubmitFormProps {
  t: any;
  setOpenDialog: any;
  vacancyId: string | undefined;
}

export const VacanciesSubmitForm: React.FC<VacanciesSubmitFormProps> = (
  props
) => {
  const { t, setOpenDialog, vacancyId } = props;
  const [form] = Form.useForm();
  const [file, setFile] = useState<any>(null);
  const [fileError, setFileError] = useState("");
  const { mutate, isPending } = Upload();

  const handleFileChange = (e: any) => {
    const uploaded = e.target.files[0];
    if (!uploaded) {
      setFile(null);
      setFileError("");
      return;
    }

    const formData = new FormData();
    formData.append("file", uploaded);

    mutate(formData, {
      onSuccess: (res: any) => {
        setFile(res?.data?.url);
        // form.setFieldValue("document_file", res?.data?.Url);
        message.success(res?.data?.message);
      },
      onError: (err: any) => {
        message.error("File upload failed");
        console.error(err);
      },
    });
  };

  const handleFileRemove = () => {
    setFile(null);
    setFileError("");
  };

  return (
    <Form
      form={form}
      className="space-y-4 max-w-md"
      initialValues={{
        full_name: "",
        phone_number: "+998 ",
      }}
      onFinish={(value: any) => {
        const finishData = {
          ...value,
          vacancy_id: vacancyId,
          document_file: file,
        };

        try {
          httpClient.post("/vacancy-applications", finishData).then((res) => {
            message.success(res.data.message);
            setOpenDialog(false);
          });
        } catch (error: any) {
          message.error(error);
        }
      }}
    >
      <div>
        <label className="block text-Bodytext_color text-sm mb-1">
          {t("fullName")}
        </label>
        <Form.Item
          name="full_name"
          rules={[{ required: true, message: t("required.name") }]}
          style={{ marginBottom: 0 }}
        >
          <input
            type="text"
            placeholder={t("fullName")}
            className="w-full border border-Clr_efef text-[#858991] focus-within:border-[#858991] rounded-[16px] px-4 py-3 outline-none"
          />
        </Form.Item>
      </div>
      <div>
        <label className="block text-Bodytext_color text-sm mb-1">
          {t("phoneNumber")}
        </label>
        <Form.Item
          name="phone_number"
          rules={[
            { required: true, message: t("required.phone") },
            {
              pattern: /^\+998\s\d{2}\s\d{3}\s\d{2}\s\d{2}$/,
              message: t("enter_valid_phone"),
            },
          ]}
          getValueFromEvent={(e) => FormatPhoneNumber(e.target.value)}
          style={{ marginBottom: 0 }}
        >
          <input
            type="tel"
            placeholder="+998 90 000 00 00"
            className="w-full border border-Clr_efef text-[#858991] focus-within:border-[#858991] rounded-[16px] px-4 py-3 outline-none"
            maxLength={17}
          />
        </Form.Item>
      </div>
      {/* <div>
        <label className="block text-Bodytext_color text-sm mb-1">
          {t("portifolio")}
        </label>
        <Form.Item
          name="link"
          rules={[
            {
              validator: (_, value) => { 
                if (!value) return Promise.resolve();
                try {
                  // eslint-disable-next-line no-new
                  new URL(value);
                  return Promise.resolve();
                } catch {
                  return Promise.reject(new Error(t("enter_valid_url")));
                }
              },
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <input
            placeholder={t("link")}
            type="text"
            className="w-full border border-Clr_efef focus-within:border-[#858991] text-[#858991] rounded-[16px] px-4 py-3 outline-none"
          />
        </Form.Item>
      </div> */}
      <div className="flex items-center gap-4 py-4">
        {file && (
          <div className="flex items-center justify-between w-full max-w-[200px]">
            <div className="flex-shrink-0 w-10 h-10 rounded-[16px] bg-[#F4F4F6] flex items-center justify-center mr-4">
              <FileIcon />
            </div>
            <div className="flex-1 w-full">Document</div>
            <button type="button" onClick={handleFileRemove} className="ml-2">
              <DeleteRedIcon />
            </button>
          </div>
        )}
        <label className="flex-1 flex items-center justify-center border-2 border-dashed border-Clr_efef rounded-[16px] px-4 py-2 cursor-pointer text-prm font-semibold pr-6">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            style={{ display: "none" }}
            aria-hidden
            onChange={handleFileChange}
          />
          {isPending ? (
            <p>Loading...</p>
          ) : (
            <span className="pointer-events-none select-none">
              {t("upload_portifolio")}
            </span>
          )}
        </label>
      </div>
      {fileError && (
        <div className="text-red-500 text-xs mt-1">{fileError}</div>
      )}
      <div className="flex items-center justify-between gap-x-5">
        <button
          onClick={() => setOpenDialog(false)}
          className="py-[9px] w-full min-w-[130px] px-4 whitespace-nowrap rounded-[24px] text-prm border border-prm flex items-center justify-center gap-x-2"
        >
          {t("cencel")}
        </button>
        <PrimaryBtn type="submit" className={"w-full"}>
          {t("apply")}
        </PrimaryBtn>
      </div>
    </Form>
  );
};

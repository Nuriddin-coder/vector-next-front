import { useState } from "react";
import { message } from "antd";
import { httpClient } from "@/utils";
import { Upload } from "@/components";

interface FileValidationOptions {
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  allowMultiple?: boolean;
}

interface FormRequestOptions {
  endpoint: string;
  fileValidation?: FileValidationOptions;
  onSuccess?: (response: any) => void;
  onError?: (error: any) => void;
  successMessage?: string;
  errorMessage?: string;
  fileUploadSuccessMessage?: string;
  fileUploadErrorMessage?: string;
}

export const useFormRequest = (options: FormRequestOptions) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string>("");
  const [fileName, setFileName] = useState("");
  const { mutate, isPending } = Upload();

  const defaultFileValidation: FileValidationOptions = {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "text/plain",
    ],
    allowMultiple: false,
  };

  const fileValidation = {
    ...defaultFileValidation,
    ...options.fileValidation,
  };

  const validateFile = (file: File): { isValid: boolean; error?: string } => {
    // Check if file exists
    if (!file || !(file instanceof File)) {
      return { isValid: false, error: "Invalid file selected" };
    }

    // Check if file is empty
    if (file.size === 0) {
      return { isValid: false, error: "File is empty" };
    }

    // Check file name
    if (!file.name || file.name.trim() === "") {
      return { isValid: false, error: "File has no name" };
    }

    // Check file size
    if (file.size > fileValidation.maxSize!) {
      const maxSizeMB = fileValidation.maxSize! / (1024 * 1024);
      return {
        isValid: false,
        error: `File size must be less than ${maxSizeMB}MB`,
      };
    }

    // Check file type
    if (!fileValidation.allowedTypes!.includes(file.type)) {
      return {
        isValid: false,
        error:
          "Please select a valid file type (PDF, Word, Excel, Image, or Text)",
      };
    }

    return { isValid: true };
  };

  const uploadFile = async (
    file: File
  ): Promise<{ success: boolean; url?: string; error?: string }> => {
    try {
      setIsUploading(true);

      // Validate file
      const validation = validateFile(file);
      if (!validation.isValid) {
        message.error(validation.error);
        return { success: false, error: validation.error };
      }

      // Create FormData
      const formData = new FormData();
      formData.append("file", file, file.name);

      // Upload using mutation
      return new Promise((resolve) => {
        mutate(formData, {
          onSuccess: (res: any) => {
            console.log("Upload success:", res);
            const fileUrl = res?.data?.Url;
            setUploadedFileUrl(fileUrl);
            setFileName(file.name);
            setIsUploading(false);

            message.success(
              options.fileUploadSuccessMessage ||
                res?.data?.Message ||
                "File uploaded successfully"
            );

            resolve({ success: true, url: fileUrl });
          },
          onError: (err: any) => {
            console.error("Upload error:", err);
            setIsUploading(false);

            // Try fallback upload method
            console.log("Trying fallback upload method...");
            fallbackUpload(file, resolve);
          },
        });
      });
    } catch (error) {
      console.error("File upload error:", error);
      setIsUploading(false);
      message.error(options.errorMessage || "Error processing file upload");
      return { success: false, error: "Error processing file upload" };
    }
  };

  const fallbackUpload = async (file: File, resolve: (result: any) => void) => {
    try {
      const fallbackFormData = new FormData();
      fallbackFormData.append("file", file);

      const response = await httpClient.post(
        "admin/upload-file",
        fallbackFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const fileUrl = response?.data?.Url;
      setUploadedFileUrl(fileUrl);
      setFileName(file.name);
      setIsUploading(false);

      message.success(
        options.fileUploadSuccessMessage ||
          response?.data?.Message ||
          "File uploaded successfully"
      );

      resolve({ success: true, url: fileUrl });
    } catch (fallbackErr: any) {
      console.error("Fallback upload also failed:", fallbackErr);
      setIsUploading(false);
      message.error(
        options.fileUploadErrorMessage || "All upload methods failed"
      );
      resolve({ success: false, error: "All upload methods failed" });
    }
  };

  const submitForm = async (
    formData: any
  ): Promise<{ success: boolean; data?: any; error?: string }> => {
    try {
      const response = await httpClient.post(options.endpoint, formData);
      message.success(options.successMessage || "Form submitted successfully");
      options.onSuccess?.(response);
      return { success: true, data: response.data };
    } catch (error: any) {
      console.error("Form submission error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        options.errorMessage ||
        "Form submission failed";
      message.error(errorMessage);
      options.onError?.(error);
      return { success: false, error: errorMessage };
    }
  };

  const clearFile = () => {
    setUploadedFileUrl("");
    setFileName("");
  };

  const getFileAcceptTypes = (): string => {
    const extensions = fileValidation
      .allowedTypes!.map((type) => {
        switch (type) {
          case "application/pdf":
            return ".pdf";
          case "application/msword":
            return ".doc";
          case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            return ".docx";
          case "application/vnd.ms-excel":
            return ".xls";
          case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
            return ".xlsx";
          case "image/jpeg":
            return ".jpg,.jpeg";
          case "image/jpg":
            return ".jpg";
          case "image/png":
            return ".png";
          case "image/gif":
            return ".gif";
          case "text/plain":
            return ".txt";
          default:
            return "";
        }
      })
      .filter((ext) => ext);

    return extensions.join(",");
  };

  return {
    // State
    isUploading,
    isPending,
    uploadedFileUrl,
    fileName,

    // Methods
    uploadFile,
    submitForm,
    clearFile,
    validateFile,

    // Utilities
    getFileAcceptTypes,
    fileValidation,
  };
};

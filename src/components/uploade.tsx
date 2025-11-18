import { httpClient } from "@/utils";
import { useMutation } from "@tanstack/react-query";

export const Upload = () => {
  return useMutation({
    mutationFn: (data: FormData) =>
      httpClient.post("upload-file", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        // Ensure FormData is properly serialized
        transformRequest: (data) => data,
      }),
  });
};

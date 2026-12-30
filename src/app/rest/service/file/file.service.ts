import { http } from "@/api/intercept";
import type { UploadedFile } from "@/types/access.types";

export const fileService = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return http.post<UploadedFile>("/files/upload", formData);
  },
};

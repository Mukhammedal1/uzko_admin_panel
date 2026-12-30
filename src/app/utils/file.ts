const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export const getFileUrl = (uuid: string) => `${API_URL}/files/serve/${uuid}`;

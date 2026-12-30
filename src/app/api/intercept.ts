import { LAYOUT_LOGIN_PATH } from "@/constants/layout/layout.constants";
import type { DownloadFile } from "@/types/common.types";
import { extractTokens } from "@/utils/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";
const TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const USER_ID_KEY = "user_id";
const REFRESH_PATH = "/auth/refresh";

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, data: unknown, message?: string) {
    super(message ?? `Request failed with status ${status}`);
    this.status = status;
    this.data = data;
  }
}

const decodeUserId = (token: string | null): number | null => {
  if (!token) return null;

  try {
    const payload = token.split(".")[1];
    if (!payload) return null;

    const json = window.atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const value = (JSON.parse(json) as Record<string, unknown>).user_id;

    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
};

export const tokenStorage = {
  get(): string | null {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(TOKEN_KEY);
  },
  set(token: string) {
    window.localStorage.setItem(TOKEN_KEY, token);
  },
  getRefresh(): string | null {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(REFRESH_TOKEN_KEY);
  },
  setRefresh(token: string) {
    window.localStorage.setItem(REFRESH_TOKEN_KEY, token);
  },
  getUserId(): number | null {
    if (typeof window === "undefined") return null;

    const stored = Number(window.localStorage.getItem(USER_ID_KEY));
    if (Number.isFinite(stored) && stored > 0) return stored;

    return decodeUserId(this.getRefresh()) ?? decodeUserId(this.get());
  },
  setUserId(userId: number) {
    window.localStorage.setItem(USER_ID_KEY, String(userId));
  },
  clear() {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
    window.localStorage.removeItem(USER_ID_KEY);
  },
};

export type RequestOptions = Omit<RequestInit, "body"> & {
  auth?: boolean;
  file?: boolean;
  params?: Record<string, string | number | boolean | null | undefined>;
  body?: unknown;
};

const buildUrl = (path: string, params?: RequestOptions["params"]) => {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
  if (!params) return url;

  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null)
      search.append(key, String(value));
  });

  const query = search.toString();
  if (!query) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${query}`;
};

const parseBody = async (response: Response) => {
  const contentType = response.headers.get("content-type") ?? "";
  return contentType.includes("application/json")
    ? await response.json()
    : await response.text();
};

const parseFileName = (disposition: string | null) => {
  if (!disposition) return "";
  const encoded = /filename*=UTF-8''([^;]+)/i.exec(disposition)?.[1];
  if (encoded) return decodeURIComponent(encoded);
  return /filename="?([^";]+)"?/i.exec(disposition)?.[1] ?? "";
};

let refreshing: Promise<boolean> | null = null;

const performRefresh = async (): Promise<boolean> => {
  const refreshToken = tokenStorage.getRefresh();
  const userId = tokenStorage.getUserId();
  if (!refreshToken || userId === null) return false;

  try {
    const response = await fetch(buildUrl(REFRESH_PATH), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, refresh_token: refreshToken }),
    });
    if (!response.ok) return false;

    const tokens = extractTokens(await parseBody(response));
    if (!tokens) return false;

    tokenStorage.set(tokens.accessToken);
    if (tokens.refreshToken) tokenStorage.setRefresh(tokens.refreshToken);
    tokenStorage.setUserId(tokens.userId ?? userId);
    return true;
  } catch {
    return false;
  }
};

const refreshSession = () => {
  if (!refreshing) {
    refreshing = performRefresh().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
};

const redirectToLogin = () => {
  if (typeof window === "undefined") return;
  if (window.location.pathname === LAYOUT_LOGIN_PATH) return;
  window.location.replace(LAYOUT_LOGIN_PATH);
};

async function send<T>(
  path: string,
  options: RequestOptions,
  retried: boolean,
): Promise<T> {
  const { auth = true, file, params, body, headers, ...init } = options;
  const finalHeaders = new Headers(headers);

  if (body !== undefined && !(body instanceof FormData)) {
    finalHeaders.set("Content-Type", "application/json");
  }

  if (auth) {
    const token = tokenStorage.get();
    if (token) finalHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(buildUrl(path, params), {
    ...init,
    headers: finalHeaders,
    body:
      body === undefined || body instanceof FormData
        ? (body as FormData | undefined)
        : JSON.stringify(body),
  });

  if (file && response.ok) {
    const download: DownloadFile = {
      blob: await response.blob(),
      filename: parseFileName(response.headers.get("content-disposition")),
    };
    return download as T;
  }

  const data = await parseBody(response);

  if (!response.ok) {
    if (response.status === 401 && auth) {
      if (!retried && (await refreshSession())) {
        return send<T>(path, options, true);
      }

      tokenStorage.clear();
      redirectToLogin();
    }
    throw new ApiError(response.status, data);
  }

  return data as T;
}

function upload<T>(
  path: string,
  body: FormData,
  onProgress: (loaded: number, total: number) => void,
  retried: boolean,
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", buildUrl(path));

    const token = tokenStorage.get();
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded, event.total);
    };
    xhr.onerror = () => reject(new TypeError("Network request failed"));
    xhr.onload = async () => {
      const contentType = xhr.getResponseHeader("content-type") ?? "";
      let data: unknown = xhr.responseText;
      if (contentType.includes("application/json")) {
        try {
          data = JSON.parse(xhr.responseText);
        } catch {
          data = xhr.responseText;
        }
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(data as T);
        return;
      }

      if (xhr.status === 401) {
        if (!retried && (await refreshSession())) {
          upload<T>(path, body, onProgress, true).then(resolve, reject);
          return;
        }
        tokenStorage.clear();
        redirectToLogin();
      }

      reject(new ApiError(xhr.status, data));
    };

    xhr.send(body);
  });
}

export function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  return send<T>(path, options, false);
}

export const http = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "POST", body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "DELETE" }),
  upload: <T>(
    path: string,
    body: FormData,
    onProgress: (loaded: number, total: number) => void,
  ) => upload<T>(path, body, onProgress, false),
  download: (path: string, body?: unknown, options?: RequestOptions) =>
    request<DownloadFile>(path, {
      ...options,
      method: body === undefined ? "GET" : "POST",
      body,
      file: true,
    }),
};

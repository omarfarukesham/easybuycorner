import { clearToken, getToken } from "@/lib/auth";

const BASE = process.env.BASE_API_URL?.replace(/\/$/, "");

export interface ApiError {
  status: number;
  code?: string;
  message?: string;
  details?: unknown;
  error?: { code?: string; message?: string; fields?: Record<string, string> };
  [key: string]: unknown;
}

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
}

export async function api<T = unknown>(path: string, options: ApiOptions = {}): Promise<T> {
  const { method = "GET", body, auth = false } = options;

  if (!BASE) {
    throw {
      status: 0,
      message:
        "API base URL is not configured. Set BASE_API_URL in .env (e.g. https://your-server/api).",
    } as ApiError;
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth) {
    const t = getToken();
    if (t) headers.Authorization = `Bearer ${t}`;
  }

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    clearToken();
    throw { status: 401, ...data } as ApiError;
  }
  if (!res.ok) {
    throw { status: res.status, ...data } as ApiError;
  }
  return data as T;
}

export function getApiErrorMessage(err: unknown, fallback = "Something went wrong."): string {
  if (typeof err === "object" && err !== null) {
    const e = err as ApiError;
    return (
      e.error?.message ||
      e.message ||
      (typeof e.code === "string" ? e.code : undefined) ||
      fallback
    );
  }
  return fallback;
}

export function getApiErrorCode(err: unknown): string | undefined {
  if (typeof err === "object" && err !== null) {
    const e = err as ApiError;
    return e.error?.code || e.code;
  }
  return undefined;
}
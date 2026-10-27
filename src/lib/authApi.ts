import { api } from "@/lib/api";
import { saveToken } from "@/lib/auth";

export interface AuthUser {
  id: string;
  mobile: string;
  name?: string;
  email?: string;
}

export interface OtpSendResponse {
  requestId: string;
  expiresIn: number;
}

export interface OtpVerifyResponse {
  token: string;
  user: AuthUser;
}

export function sendOtp(mobile: string): Promise<OtpSendResponse> {
  return api<OtpSendResponse>("/auth/otp/send", { method: "POST", body: { mobile } });
}

export async function verifyOtp(requestId: string, code: string): Promise<OtpVerifyResponse> {
  const data = await api<OtpVerifyResponse>("/auth/otp/verify", {
    method: "POST",
    body: { requestId, code },
  });
  saveToken(data.token);
  return data;
}

export function fetchMe(): Promise<AuthUser> {
  return api<AuthUser>("/auth/me", { auth: true });
}
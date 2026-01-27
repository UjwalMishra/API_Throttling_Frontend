import api from "./api";
import type { UserTier, AuthResponse, MessageResponse, TestRateLimitResponse } from "../types/auth";
import type { AxiosResponse } from "axios";

export const loginApi = (data: {
  email: string;
  password: string;
}): Promise<AxiosResponse<AuthResponse, { email: string; password: string }>> =>
  api.post("/auth/login", data);

export const signupApi = (data: {
  name: string;
  email: string;
  password: string;
}): Promise<AxiosResponse<AuthResponse, { name: string; email: string; password: string }>> =>
  api.post("/auth/signup", data);

export const updateTierApi = (
  tier: UserTier
): Promise<AxiosResponse<AuthResponse, { tier: UserTier }>> =>
  api.patch("/users/tier", { tier });

export const testRateLimitApi = (): Promise<AxiosResponse<TestRateLimitResponse, null>> =>
  api.get("/test-rate-limit");

export const logoutApi = (): Promise<AxiosResponse<MessageResponse, null>> =>
  api.post("/auth/logout");

export const refreshTokenApi = (): Promise<AxiosResponse<AuthResponse, null>> =>
  api.post("/auth/refresh-token");

import api from "./axios";

export const loginApi = (data: {
  email: string;
  password: string;
}) => api.post("/auth/login", data);

export const signupApi = (data: {
  name: string;
  email: string;
  password: string;
}) => api.post("/auth/signup", data);

export const updateTierApi = (tier: "FREE" | "PREMIUM") =>
  api.patch("/users/tier", { tier });


export const testRateLimitApi = () =>
  api.get("/test-rate-limit");

export const logoutApi = () => api.post("/auth/logout");


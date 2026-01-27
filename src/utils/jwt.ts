import type { User, UserTier } from "../types/auth";

type JwtPayload = {
  userId: string;
  email: string;
  name: string;
  tier: UserTier;
  exp: number;
};

export const getTierFromToken = (): UserTier | null => {
  const token = localStorage.getItem("access_token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1])) as JwtPayload;
    return payload.tier;
  } catch {
    return null;
  }
};

export const getUserFromToken = (): User | null => {
  const token = localStorage.getItem("access_token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1])) as JwtPayload;
    return {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
      tier: payload.tier,
    };
  } catch {
    return null;
  }
};

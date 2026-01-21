type JwtPayload = {
  userId: string;
  email: string;
  name: string;
  tier: "FREE" | "PREMIUM";
  exp: number;
};

export const getTierFromToken = (): "FREE" | "PREMIUM" | null => {
  const token = localStorage.getItem("access_token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1])) as JwtPayload;
    return payload.tier;
  } catch {
    return null;
  }
};

export const getUserFromToken = () => {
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

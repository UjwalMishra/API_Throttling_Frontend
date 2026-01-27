import { useState, useEffect, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { setAccessToken, removeAccessToken, getAccessToken } from "../utils/token";
import { getUserFromToken } from "../utils/jwt";
import { loginApi, logoutApi, signupApi, updateTierApi } from "../services/authService";
import type { User, UserTier } from "../types/auth";


interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize user from token on mount
  useEffect(() => {
    const token = getAccessToken();
    if (token) {
      const userData = getUserFromToken();
      setUser(userData);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await loginApi({ email, password });
      setAccessToken(res.data.accessToken);
      const userData = getUserFromToken();
      setUser(userData);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      const errorMessage = error.response?.data?.message || "Login failed";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await signupApi({ name, email, password });
      setAccessToken(res.data.accessToken);
      const userData = getUserFromToken();
      setUser(userData);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      const errorMessage = error.response?.data?.message || "Signup failed";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await logoutApi();
    } catch {
      // Continue with logout even if API call fails
    } finally {
      removeAccessToken();
      setUser(null);
      setIsLoading(false);
    }
  };

  const updateTier = async (tier: UserTier) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await updateTierApi(tier);
      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
      }
      const userData = getUserFromToken();
      setUser(userData);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      const errorMessage = error.response?.data?.message || "Failed to update tier";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    signup,
    logout,
    updateTier,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

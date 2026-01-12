import { useState } from "react";
import { testRateLimitApi, updateTierApi } from "../api/auth.api";
import { setAccessToken } from "../utils/token";
import { logoutApi } from "../api/auth.api";
import { removeAccessToken } from "../utils/token";
import { useNavigate } from "react-router-dom";
import { getSecondsUntilReset } from "../utils/time";
import { getTierFromToken } from "../utils/jwt";

type RateLimitInfo = {
  limit: string;
  remaining: string;
  reset: string;
};

const Dashboard = () => {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<number | null>(null);
  const [rateInfo, setRateInfo] = useState<RateLimitInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentTier, setCurrentTier] = useState<"FREE" | "PREMIUM">(
    () => getTierFromToken() ?? "FREE"
  );
  const [tierLoading, setTierLoading] = useState(false);
  const [accountMessage, setAccountMessage] = useState("");

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutApi();
    } catch {
      // even if backend fails, logout frontend
    } finally {
      removeAccessToken();
      navigate("/login");
    }
  };

  const handleToggleTier = async () => {
    const nextTier = currentTier === "FREE" ? "PREMIUM" : "FREE";
    setAccountMessage("");
    setTierLoading(true);

    try {
      const res = await updateTierApi(nextTier);

      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
      }

      setCurrentTier(res.data.user.tier);
      setAccountMessage(`Tier switched to ${res.data.user.tier}`);
    } catch {
      setAccountMessage("Failed to update tier");
    } finally {
      setTierLoading(false);
    }
  };

  const handleTestRequest = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await testRateLimitApi();

      setStatus(res.status);
      setMessage(res.data.message);

      setRateInfo({
        limit: res.headers["x-ratelimit-limit"],
        remaining: res.headers["x-ratelimit-remaining"],
        reset: res.headers["x-ratelimit-reset"],
      });
    } catch (err: any) {
      setStatus(err.response?.status);
      setMessage(err.response?.data?.message || "Request failed");

      if (err.response?.headers) {
        setRateInfo({
          limit: err.response.headers["x-ratelimit-limit"],
          remaining: err.response.headers["x-ratelimit-remaining"],
          reset: err.response.headers["x-ratelimit-reset"],
        });
      }
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="min-h-screen bg-gray-50 py-10">
    <div className="max-w-xl mx-auto px-4 flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Test API rate limits and manage your account
        </p>
      </div>

      {/* Rate Limit Tester */}
      <div className="bg-white border rounded-lg shadow-sm p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-medium text-lg">Rate Limit Test</h2>
          {status && (
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                status === 200
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {status}
            </span>
          )}
        </div>

        <button
          onClick={handleTestRequest}
          disabled={loading}
          className="border rounded-md px-4 py-2 w-fit text-sm hover:bg-gray-100 disabled:opacity-50"
        >
          {loading ? "Sending request..." : "Send Test Request"}
        </button>

        {message && (
          <p className="text-sm text-gray-700">
            <strong>Message:</strong> {message}
          </p>
        )}

        {rateInfo && (
          <div className="grid grid-cols-3 gap-3 text-sm mt-2">
            <div className="bg-gray-50 border rounded p-2 text-center">
              <p className="text-xs text-gray-500">Limit</p>
              <p className="font-medium">{rateInfo.limit}</p>
            </div>
            <div className="bg-gray-50 border rounded p-2 text-center">
              <p className="text-xs text-gray-500">Remaining</p>
              <p className="font-medium">{rateInfo.remaining}</p>
            </div>
            <div className="bg-gray-50 border rounded p-2 text-center">
              <p className="text-xs text-gray-500">Resets In</p>
              <p className="font-medium">
                {getSecondsUntilReset(rateInfo.reset)}s
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Account Section */}
      <div className="bg-white border rounded-lg shadow-sm p-5 flex flex-col gap-4">
        <h2 className="font-medium text-lg">Account</h2>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500">Current Tier:</span>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              currentTier === "PREMIUM"
                ? "bg-indigo-100 text-indigo-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {currentTier}
          </span>
        </div>

        {accountMessage && (
          <p className="text-sm text-blue-600">{accountMessage}</p>
        )}

        <button
          onClick={handleToggleTier}
          disabled={tierLoading}
          className="border rounded-md px-4 py-2 w-fit text-sm hover:bg-gray-100 disabled:opacity-50"
        >
          {tierLoading
            ? "Updating..."
            : `Switch to ${
                currentTier === "FREE" ? "PREMIUM" : "FREE"
              }`}
        </button>

        <p className="text-xs text-gray-400">
          * Toggle is for testing/demo purposes only
        </p>
      </div>

      {/* Session */}
      <div className="bg-white border rounded-lg shadow-sm p-5 flex flex-col gap-4">
        <h2 className="font-medium text-lg">Session</h2>

        <button
          onClick={handleLogout}
          className="border border-red-300 text-red-600 rounded-md px-4 py-2 w-fit text-sm hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </div>
  </div>
);

};

export default Dashboard;

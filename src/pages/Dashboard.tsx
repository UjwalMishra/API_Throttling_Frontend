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

    try {
      const res = await updateTierApi(nextTier);

      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
      }

      setCurrentTier(res.data.user.tier);
      alert(`Tier switched to ${res.data.user.tier}`);
    } catch {
      alert("Failed to update tier");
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
    <div className="p-6 max-w-xl mx-auto flex flex-col gap-6">
      <h1 className="text-xl font-medium">Dashboard</h1>

      {/* Rate Limit Tester */}
      <div className="border rounded p-4 flex flex-col gap-3">
        <h2 className="font-medium">Rate Limit Test</h2>

        <button
          onClick={handleTestRequest}
          disabled={loading}
          className="border rounded px-4 py-2 w-fit"
        >
          {loading ? "Sending..." : "Send Test Request"}
        </button>

        {status && (
          <p className="text-sm">
            <strong>Status:</strong> {status}
          </p>
        )}

        {message && (
          <p className="text-sm">
            <strong>Message:</strong> {message}
          </p>
        )}

        {rateInfo && (
          <div className="text-sm flex flex-col gap-1">
            <p>
              <strong>Limit:</strong> {rateInfo.limit}
            </p>
            <p>
              <strong>Remaining:</strong> {rateInfo.remaining}
            </p>
            <p>
              <strong>Resets in:</strong> {getSecondsUntilReset(rateInfo.reset)}{" "}
              seconds
            </p>
          </div>
        )}
      </div>

      {/* Upgrade Section */}
      <div className="border rounded p-4 flex flex-col gap-3">
        <h2 className="font-medium">Account</h2>

        <p className="text-sm">
          <strong>Current Tier:</strong> {currentTier}
        </p>

        <button
          onClick={handleToggleTier}
          className="border rounded px-4 py-2 w-fit"
        >
          Switch to {currentTier === "FREE" ? "PREMIUM" : "FREE"}
        </button>

        <p className="text-xs text-gray-500">
          * Toggle is for testing/demo purposes only
        </p>
      </div>

      <div className="border rounded p-4 flex flex-col gap-3">
        <h2 className="font-medium">Session</h2>

        <button
          onClick={handleLogout}
          className="border rounded px-4 py-2 w-fit"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

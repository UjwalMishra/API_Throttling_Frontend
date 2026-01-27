import { useState } from "react";
import { testRateLimitApi } from "../services/authService";
import { getSecondsUntilReset } from "../utils/time";
import { useAuth } from "../context/AuthContext";
import { AiTwotoneThunderbolt } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { AxiosError } from "axios";
import Button from "../components/ui/Button";
import type { UserTier } from "../types/auth";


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

  const { user, updateTier } = useAuth();

  const [updatingTier, setUpdatingTier] = useState(false);
  const [tierUpdateMessage, setTierUpdateMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Handle tier update via direct API call
  const handleToggleTier = async () => {
    if (!user) return;

    setUpdatingTier(true);
    setTierUpdateMessage(null);

    const nextTier: UserTier = user.tier === "FREE" ? "PREMIUM" : "FREE";


    try {
      // Use the context method which handles API call and state update
      await updateTier(nextTier);

      setTierUpdateMessage({
        type: 'success',
        text: `Tier updated to ${nextTier}`
      });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setTierUpdateMessage({
        type: 'error',
        text: error.response?.data?.message || "Failed to update tier"
      });
    } finally {
      setUpdatingTier(false);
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
    }
    catch (err: unknown) {
      if (err instanceof AxiosError) {
        setStatus(err.response?.status ?? null);
        setMessage(err.response?.data?.message || "Request failed");

        const headers = err.response?.headers;
        if (headers) {
          setRateInfo({
            limit: headers["x-ratelimit-limit"],
            remaining: headers["x-ratelimit-remaining"],
            reset: headers["x-ratelimit-reset"],
          });
        }
      } else {
        setMessage("Unexpected error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Test API rate limits and manage your account tier
        </p>
      </div>

      {/* Rate Limit Tester Card */}
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
              <AiTwotoneThunderbolt size={28} color="white" />
            </div>
            <h2 className="font-bold text-xl text-gray-900">Rate Limit Test</h2>
          </div>
          {status && (
            <span
              className={`text-sm px-3 py-1.5 rounded-full font-semibold ${status === 200
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
                }`}
            >
              {status === 200 ? "✓ Success" : "✗ Failed"} ({status})
            </span>
          )}
        </div>

        <Button
          onClick={handleTestRequest}
          isLoading={loading}
          variant="secondary"
          className="mt-2 py-3"
        >
          Send Test Request
        </Button>

        {message && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong className="text-gray-900">Response:</strong> {message}
            </p>
          </div>
        )}

        {rateInfo && (
          <div className="grid grid-cols-3 gap-4 mt-2">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-purple-600 mb-1">Limit</p>
              <p className="text-2xl font-bold text-purple-900">{rateInfo.limit}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-blue-600 mb-1">Remaining</p>
              <p className="text-2xl font-bold text-blue-900">{rateInfo.remaining}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-amber-600 mb-1">Resets In</p>
              <p className="text-2xl font-bold text-amber-900">
                {getSecondsUntilReset(rateInfo.reset)}s
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Account Tier Card */}
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-6 flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
            <FaUser color="white" size={28} />
          </div>
          <h2 className="font-bold text-xl text-gray-900">Account Tier</h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">Current Tier:</span>
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-bold ${user?.tier === "PREMIUM"
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
              }`}
          >
            {user?.tier || "FREE"}
          </span>
        </div>

        {tierUpdateMessage && (
          <div className={`border rounded-lg px-4 py-3 ${tierUpdateMessage.type === 'success'
            ? "bg-green-50 border-green-200"
            : "bg-red-50 border-red-200"
            }`}>
            <p className={`text-sm font-medium ${tierUpdateMessage.type === 'success' ? "text-green-700" : "text-red-700"
              }`}>
              {tierUpdateMessage.text}
            </p>
          </div>
        )}

        <Button
          onClick={handleToggleTier}
          isLoading={updatingTier}
          variant="secondary"
          className="mt-2 py-3"
        >
          {`Switch to ${user?.tier === "FREE" ? "PREMIUM" : "FREE"}`}
        </Button>

        <p className="text-xs text-gray-500 italic text-center">
          * Toggle is for testing/demo purposes only
        </p>
      </div>
    </div>
  );
};

export default Dashboard;

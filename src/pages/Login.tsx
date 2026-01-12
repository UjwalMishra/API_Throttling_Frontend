import { useState } from "react";
import { loginApi } from "../api/auth.api";
import { setAccessToken } from "../utils/token";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginApi({ email, password });

      const accessToken = res.data.accessToken;
      setAccessToken(accessToken);

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-96 border rounded p-6 flex flex-col gap-4"
      >
        <h1 className="text-lg font-medium">Login</h1>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className="border px-3 py-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border px-3 py-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="border rounded py-2 hover:bg-gray-100"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="text-sm">
        Don’t have an account?{" "}
        <Link to="/signup" className="underline">
          Signup
        </Link>
      </p>
    </div>
  );
};

export default Login;

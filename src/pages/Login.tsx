import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../context/AuthContext";
import { loginSchema } from "../validations/auth.validation";
import type { LoginFormData } from "../validations/auth.validation";
import Input from "../components/ui/Input";
import LockIcon from "../components/icons/LockIcon";
import LoadingIcon from "../components/icons/LoadingIcon";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      navigate("/dashboard");
    } catch (err: any) {
      setError("root", {
        message: err.message || "Login failed",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-2xl p-8 flex flex-col gap-6"
    >
      {/* Header */}
      <div className="text-center mb-2">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-black rounded-xl mb-4">
          <LockIcon className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome Back</h1>
        <p className="text-sm text-gray-600">
          Login to continue to your dashboard
        </p>
      </div>

      {/* Global error */}
      {errors.root && (
        <div className="bg-red-50/80 border border-red-300 text-red-700 text-sm rounded-lg px-4 py-3 flex items-center gap-2">
          <span>{errors.root.message}</span>
        </div>
      )}

      {/* Email */}
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register("email")}
      />

      {/* Password */}
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register("password")}
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 bg-black text-white rounded-lg py-3 text-sm font-semibold hover:bg-white hover:text-black hover:border disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer transition-all duration-300"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <LoadingIcon size={28} color="black" />
            Logging in...
          </span>
        ) : (
          "Login"
        )}
      </button>

      {/* Footer */}
      <p className="text-sm text-center text-gray-600 mt-2">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline transition-colors"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
};

export default Login;

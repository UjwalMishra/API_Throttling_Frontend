import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../context/AuthContext";
import { signupSchema } from "../validations/auth.validation";
import type { SignupFormData } from "../validations/auth.validation";
import Input from "../components/ui/Input";
import AddUserIcon from "../components/icons/AddUserIcon";
import LoadingIcon from "../components/icons/LoadingIcon";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<SignupFormData>({
    resolver: yupResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      await signup(data.name, data.email, data.password);
      navigate("/dashboard");
    } catch (err: any) {
      setError("root", {
        message: err.message || "Signup failed",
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
          <AddUserIcon color="white" size={28} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Create Account
        </h1>
        <p className="text-sm text-gray-600">
          Sign up to start testing API rate limits
        </p>
      </div>

      {/* Global error */}
      {errors.root && (
        <div className="bg-red-50/80 border border-red-300 text-red-700 text-sm rounded-lg px-4 py-3 flex items-center gap-2">
          <span>{errors.root.message}</span>
        </div>
      )}

      {/* Name */}
      <Input
        label="Username"
        type="text"
        placeholder="John Doe"
        error={errors.name?.message}
        {...register("name")}
      />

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
            Creating account...
          </span>
        ) : (
          "Create Account"
        )}
      </button>

      {/* Footer */}
      <p className="text-sm text-center text-gray-600 mt-2">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline transition-colors"
        >
          Login
        </Link>
      </p>
    </form>
  );
};

export default Signup;

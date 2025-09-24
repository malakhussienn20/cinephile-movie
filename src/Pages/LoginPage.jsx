import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginApi } from "../services/authServices";
import { Link, useNavigate } from "react-router-dom";
import { Loginscheme } from "../schema/LoginScheme";
import { Input, Button } from "@heroui/react";
import { AuthContext } from "../Contexts/AuthContext";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(Loginscheme),
  });

  async function handleLogin(formData) {
    setErrorMsg("");
    setIsLoading(true);
    const data = await loginApi(formData);
    setIsLoading(false);

    if (data.message === "success") {
      localStorage.setItem("token", data.token);
      setIsLoggedIn(true);
      navigate("/");
    } else {
      setErrorMsg(data.error);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#121212] px-4">
      <div className="w-full max-w-md space-y-8 bg-[#1a1a1a] p-8 sm:p-10 rounded-xl shadow-lg">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-white text-3xl sm:text-4xl font-bold tracking-tight">
            Login to CineBuddies
          </h2>
          <p className="mt-2 text-stone-400">
            Welcome back! Please sign in to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleLogin)} className="space-y-6">
          {/* Email */}
          <Input
            {...register("email")}
            type="email"
            label="Email Address "
            color="white"
            variant="bordered"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.email?.message)}
            errorMessage={errors.email?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              inputWrapper:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-pink-600 h-14",
              input: "text-white",
            }}
          />

          {/* Password */}
          <Input
            {...register("password")}
            type="password"
            label="Password"
            variant="bordered"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.password?.message)}
            errorMessage={errors.password?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              inputWrapper:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-pink-600 h-14",
              input: "text-white",
            }}
          />

          {/* Submit */}
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full h-12 text-lg font-bold tracking-wider bg-pink-600 hover:bg-pink-700 text-white"
          >
            Login
          </Button>
        </form>

        {/* Error */}
        {errorMsg && (
          <p className="text-center text-sm text-pink-500">{errorMsg}</p>
        )}

        {/* Register link */}
        <p className="text-center text-sm text-stone-400">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-pink-500 hover:text-pink-400 transition-colors"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}

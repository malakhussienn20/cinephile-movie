import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Registerscheme } from "../schema/RegisterScheme";
import { registerApi } from "../services/authServices";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(Registerscheme),
    mode: "onBlur",
  });

  async function handleRegister(formData) {
    setIsLoading(true);
    const data = await registerApi(formData);
    setIsLoading(false);

    if (data.error) {
      setErrorMsg(data.error);
      setSuccessMsg("");
    } else if (data.message) {
      reset();
      setErrorMsg("");
      setSuccessMsg(data.message);
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#121212] px-4">
      <div className="w-full max-w-lg space-y-8 bg-[#1a1a1a] p-8 sm:p-10 rounded-xl shadow-lg">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-white text-3xl sm:text-4xl font-bold tracking-tight">
            Create Your Account
          </h2>
          <p className="mt-2 text-stone-400">
            Join CineBuddies and start your movie journey!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleRegister)} className="space-y-6">
          {/* Name */}
          <Input
            {...register("name")}
            type="text"
            label="Full Name"
            variant="bordered"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.name?.message)}
            errorMessage={errors.name?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              inputWrapper:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-red-600 h-14",
              input: "text-white",
            }}
          />

          {/* Email */}
          <Input
            {...register("email")}
            type="email"
            label="Email Address"
            variant="bordered"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.email?.message)}
            errorMessage={errors.email?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              inputWrapper:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-red-600 h-14",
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

          {/* Confirm Password */}
          <Input
            {...register("rePassword")}
            type="password"
            label="Confirm Password"
            variant="bordered"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.rePassword?.message)}
            errorMessage={errors.rePassword?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              inputWrapper:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-pink-600 h-14",
              input: "text-white",
            }}
          />

          {/* DOB */}
          <Input
            {...register("dateOfBirth")}
            type="date"
            label="Date of Birth"
            variant="bordered"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.dateOfBirth?.message)}
            errorMessage={errors.dateOfBirth?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              inputWrapper:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-pink-600 h-14",
              input: "text-white",
            }}
          />

          {/* Gender */}
          <Select
            {...register("gender")}
            label="Gender"
            variant="bordered"
            color="white"
            radius="sm"
            size="lg"
            isInvalid={Boolean(errors.gender?.message)}
            errorMessage={errors.gender?.message}
            classNames={{
              label:
                "text-white group-data-[focus=true]:text-white group-data-[filled=true]:text-white",
              trigger:
                "bg-[#222222] border-2 border-stone-700 group-data-[focus=true]:border-pink-600 h-14 text-white",
              value: "text-white",
            }}
          >
            <SelectItem key="male">Male</SelectItem>
            <SelectItem key="female">Female</SelectItem>
          </Select>

          {/* Submit */}
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full h-12 text-lg font-bold tracking-wider bg-pink-600 hover:bg-pink-700 text-white"
          >
            Register
          </Button>
        </form>

        {/* Error / Success */}
        {errorMsg && (
          <p className="text-center text-sm text-pink-500">{errorMsg}</p>
        )}
        {successMsg && (
          <p className="text-center text-sm text-green-500">{successMsg}</p>
        )}

        {/* Login link */}
        <p className="text-center text-sm text-stone-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-pink-500 hover:text-pink-400 transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

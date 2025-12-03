"use client";

import { useForm, type SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Cookies from "js-cookie";
import { FcGoogle } from "react-icons/fc";
import Image from "next/image";
import Alert from "@/src/components/ui/alert";
import { AuthService, type LoginResponse } from "@/src/services/authService";

interface LoginFormInputs {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormInputs>();

  const handleLoginSuccess = (token: string, role: string) => {
    Cookies.set("token", token, { expires: 7 });
    Cookies.set("role", role, { expires: 7 });

    if (role === "user") router.push("/dashboard/user");
    else if (role === "admin") router.push("/dashboard/admin/booking");
    else setErrorMessage("Role tidak dikenali");
  };

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    try {
      const res: LoginResponse = await AuthService.login(data);
      handleLoginSuccess(res.token, res.data.role);
    } catch (err: unknown) {
      if (err instanceof Error) setErrorMessage(err.message);
      else setErrorMessage("Login gagal");
    }
  };

  return (
    <div className="flex ">

      {/* ===========================
          LEFT SIDE BIG TEXT
      ============================ */}
      <div className="flex flex-col justify-center w-1/2 pr-10">
        <h1 className="mb-6 text-6xl font-bold leading-tight text-blue-900">
          Let’s Capture <br />
          Your Memorable <br />
          Journey With Us!
        </h1>

        <p className="max-w-md text-lg text-blue-800">
          Explore our work collection of stylish photography and creative visual
          storytelling crafted personally just for you.
        </p>
      </div>

      {/* ===========================
          RIGHT SIDE: LOGIN CARD
      ============================ */}
      <div className="flex items-center justify-center w-1/2">
        <div className="w-full max-w-md p-8 border shadow-xl bg-blue-50/80 backdrop-blur-md rounded-2xl border-white/40 ">

          {/* Title */}
          <h2 className="text-3xl font-extrabold text-center text-blue-800">
            Fotograferin
          </h2>

          <h4 className="mt-2 mb-6 text-lg font-semibold text-center text-blue-700">
            
            <span className="font-light text-gray-700">Login To Continue</span>
          </h4>

          {/* Error */}
          {errorMessage && (
            <Alert
              type="error"
              message={errorMessage}
              onClose={() => setErrorMessage(null)}
            />
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)} className="mb-6 space-y-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-blue-900">
                Email
              </label>
              <input
                {...register("email", { required: true })}
                type="email"
                placeholder="username@gmail.com"
                className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-blue-900">
                Password
              </label>
              <input
                {...register("password", { required: true })}
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-800">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 font-semibold text-white transition bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50"
            >
              {isSubmitting ? "Memproses..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-grow border-t-2 border-blue-200" />
            <span className="text-sm text-slate-500">or continue with</span>
            <div className="flex-grow border-t-2 border-blue-200" />
          </div>

          {/* SOCIAL BUTTON */}
          <button className="flex justify-center w-full gap-3 py-3 text-gray-700 border-2 border-blue-200 rounded-xl hover:bg-blue-50">
            <FcGoogle className="text-2xl" /> Login with Google
          </button>

          {/* Register */}
          <p className="mt-6 text-sm text-center text-slate-600">
            Don&apos;t have an account?{" "}
            <a href="/register" className="font-semibold text-blue-600 hover:text-blue-800">
              Register for free
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

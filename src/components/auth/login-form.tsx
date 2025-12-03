"use client"

import type { FieldValues, Path, UseFormRegister, UseFormHandleSubmit, SubmitHandler } from "react-hook-form"
import { FcGoogle } from "react-icons/fc"
import { SiGithub } from "react-icons/si"
import { FaFacebook } from "react-icons/fa"
import Image from "next/image"
import Alert from "@/src/components/ui/alert"

interface LoginFormProps<T extends FieldValues> {
  register: UseFormRegister<T>
  handleSubmit: UseFormHandleSubmit<T>
  onSubmit: SubmitHandler<T>
  isSubmitting: boolean
  errorMessage: string | null
  setErrorMessage: (message: string | null) => void
}

export default function LoginForm<T extends FieldValues>({
  register,
  handleSubmit,
  onSubmit,
  isSubmitting,
  errorMessage,
  setErrorMessage,
}: LoginFormProps<T>) {
  return (
    <div className="p-6 border shadow-2xl bg-white/80 backdrop-blur-md rounded-2xl sm:p-8 border-white/40">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-16">
          <Image src="/image/Fotograferin.png" alt="Fotograferin logo" fill className="object-contain" priority />
        </div>
      </div>

      {/* Welcome Text */}
      <div className="mb-8 text-center">
        <h2 className="mb-2 text-3xl font-bold text-blue-900">Welcome Back!</h2>
        <p className="font-medium text-blue-600">Login to Continue</p>
      </div>

      {/* Error Alert */}
      {errorMessage && <Alert type="error" message={errorMessage} onClose={() => setErrorMessage(null)} />}

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="mb-6 space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium text-blue-900">Email</label>
          <input
            {...register("email" as Path<T>, { required: true })}
            type="email"
            placeholder="username@gmail.com"
            className="w-full px-4 py-3 transition border-2 border-blue-200 text-slate-900 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-blue-900">Password</label>
          <input
            {...register("password" as Path<T>, { required: true })}
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 transition border-2 border-blue-200 text-slate-900 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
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
          className="w-full py-3 font-semibold text-white transition duration-300 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Memproses..." : "Login"}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-grow border-t-2 border-blue-200"></div>
        <span className="text-sm font-medium text-slate-500">atau</span>
        <div className="flex-grow border-t-2 border-blue-200"></div>
      </div>

      {/* Social Login */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <button className="flex items-center justify-center py-3 transition border-2 border-blue-200 rounded-xl hover:bg-blue-50">
          <FcGoogle className="text-2xl" />
        </button>
        <button className="flex items-center justify-center py-3 transition border-2 border-blue-200 rounded-xl hover:bg-blue-50">
          <SiGithub className="text-2xl text-slate-700" />
        </button>
        <button className="flex items-center justify-center py-3 transition border-2 border-blue-200 rounded-xl hover:bg-blue-50">
          <FaFacebook className="text-2xl text-blue-600" />
        </button>
      </div>

      {/* Register Link */}
      <p className="text-sm text-center text-slate-600">
        Belum punya akun?{" "}
        <a href="/register" className="font-semibold text-blue-600 hover:text-blue-800">
          Daftar di sini
        </a>
      </p>
    </div>
  )
}

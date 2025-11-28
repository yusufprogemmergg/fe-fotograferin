"use client"

import { useForm, SubmitHandler } from "react-hook-form"
import { useRouter } from "next/navigation"
import { FcGoogle } from "react-icons/fc"
import Cookies from "js-cookie"
import Image from "next/image"
import { useState } from "react"
import { AuthService, LoginResponse } from "@/src/services/authService"
import Alert from "@/src/components/ui/alert"

interface LoginFormInputs {
  email: string
  password: string
}

export default function LoginPage() {
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { register, handleSubmit, formState: { isSubmitting } } =
    useForm<LoginFormInputs>()

  const handleLoginSuccess = (access_token: string, role: string) => {
    Cookies.set("token", access_token, { expires: 7 })
    Cookies.set("role", role, { expires: 7 })

    if (role === "user") router.push("/dashboard/user")
    else if (role === "admin") router.push("/dashboard/admin/booking")
    else setErrorMessage("Role tidak dikenali")
  }

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    try {
      const res: LoginResponse = await AuthService.login(data)
      handleLoginSuccess(res.access_token, res.user.role)
    } catch (err: unknown) {
      if (err instanceof Error) setErrorMessage(err.message)
      else setErrorMessage("Login gagal")
    }
  }

  return (
    <div className="flex justify-end min-h-screen">
      <div className="w-full max-w-md p-8 border shadow-lg bg-white/10 backdrop-blur-2xl border-white/30">

        <Image
          src={"/image/Fotograferin.png"}
          alt="logo"
          width={200}
          height={100}
          className="mx-auto"
        />

        <h1 className="pt-10 mb-6 text-2xl font-bold text-center text-white">
          Masuk ke Akun Anda
        </h1>

        {/* Tampilkan Alert jika errorMessage ada */}
        {errorMessage && (
          <Alert type="error" message={errorMessage} onClose={() => setErrorMessage(null)} />
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 text-black border border-white rounded-lg "
          />
          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 text-black border border-white rounded-lg "
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 text-white transition bg-gray-700 rounded-lg hover:bg-gray-600 disabled:opacity-50"
          >
            {isSubmitting ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="border-t border-gray-300 grow"></div>
          <span className="text-sm text-gray-400">atau</span>
          <div className="border-t border-gray-300 grow"></div>
        </div>

        <button className="flex items-center justify-center w-full gap-2 py-3 border rounded-lg hover:text-black hover:bg-gray-100">
          <FcGoogle className="text-xl" />
          Daftar dengan Google
        </button>

        <p className="mt-6 text-sm text-center text-gray-700">
          Belum punya akun?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Daftar di sini
          </a>
        </p>
      </div>
    </div>
  )
}

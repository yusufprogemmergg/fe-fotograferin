"use client"

import { useForm, SubmitHandler } from "react-hook-form"
import { useRouter } from "next/navigation"
import { FcGoogle } from "react-icons/fc"
import Cookies from "js-cookie"
import Image from "next/image"
import { useState } from "react"
import { AuthService, RegisterResponse } from "@/src/services/authService"
import Alert from "@/src/components/ui/alert"
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"

type Role = "user"

interface RegisterFormInputs {
  name: string
  email: string
  password: string
  role: Role
}

export default function RegisterPage() {
  const router = useRouter()

  const [message, setMessage] = useState<string | null>(null)
  const [alertType, setAlertType] = useState<"success" | "error">("success")

  // state untuk show/hide password
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormInputs>({
    defaultValues: { role: "user" },
  })

  const onSubmit: SubmitHandler<RegisterFormInputs> = async (data) => {
    try {
      const res: RegisterResponse = await AuthService.register(data)
      Cookies.set("token", res.token, { expires: 7 })

      setAlertType("success")
      setMessage("Registrasi berhasil!")

      setTimeout(() => {
        router.push("/login")
      }, 1200)

    } catch (err) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan"
      setAlertType("error")
      setMessage(msg)
    }
  }

  return (
    <div className="flex justify-end min-h-screen">

      {/* ALERT Global */}
      {message && (
        <Alert
          type={alertType}
          message={message}
          onClose={() => setMessage(null)}
        />
      )}

      <div className="w-full max-w-md p-8 border shadow-lg bg-white/10 backdrop-blur-2xl border-white/30">

        <Image
          src="/image/Fotograferin.png"
          alt="logo"
          width={200}
          height={100}
          className="mx-auto"
        />

        <h1 className="pt-10 mb-6 text-xl font-bold text-center text-white">
          Buat Akun Baru
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          <input
            {...register("name", { required: true })}
            type="text"
            placeholder="Nama Lengkap"
            className="w-full px-4 py-3 text-black border border-white rounded-lg "
          />

          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 text-black border border-white rounded-lg "
          />

          {/* INPUT PASSWORD + EYE ICON */}
          <div className="relative">
            <input
              {...register("password", { required: true })}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-3 text-black border border-white rounded-lg "
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute text-xl text-gray-700 -translate-y-1/2 right-3 top-1/2"
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 text-white bg-gray-700 rounded-lg hover:bg-gray-600 disabled:opacity-50"
          >
            {isSubmitting ? "Mendaftar..." : "Daftar"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="border-t border-gray-300 grow"></div>
          <span className="text-sm text-gray-300">atau</span>
          <div className="border-t border-gray-300 grow"></div>
        </div>

        <button className="flex items-center justify-center w-full gap-2 py-3 border rounded-lg hover:text-black hover:bg-gray-100">
          <FcGoogle className="text-xl" />
          Daftar dengan Google
        </button>

        <p className="mt-6 text-sm text-center text-gray-200">
          Sudah punya akun?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Masuk di sini
          </a>
        </p>
      </div>
    </div>
  )
}

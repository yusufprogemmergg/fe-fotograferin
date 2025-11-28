'use client'

import { useForm, SubmitHandler } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { FcGoogle } from 'react-icons/fc' // ✅ Google logo dari react-icons

type Role = 'user'
interface RegisterFormInputs {
  name: string
  email: string
  password: string
  role: Role
}

export default function RegisterPage() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormInputs>()

  const onSubmit: SubmitHandler<RegisterFormInputs> = async (data) => {
    try {
      const res = await axios.post('https://unchangefully-unmusicianly-benson.ngrok-free.dev/api/register', data)

      localStorage.setItem('token', res.data.token)
      router.push('/login')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        alert(err.response?.data?.message || 'Terjadi kesalahan saat register')
      } else {
        alert('Terjadi kesalahan saat register')
      }
    }
  }

return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        
        <h1 className="text-2xl font-bold mb-6 text-center">Daftar Akun</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register('name', { required: true })}
            placeholder="Nama Lengkap"
            type="text"
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            {...register('email', { required: true })}
            placeholder="Email"
            type="email"
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            {...register('password', { required: true })}
            placeholder="Password"
            type="password"
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isSubmitting ? 'Mendaftar...' : 'Daftar'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="text-gray-400 text-sm">atau</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <button
          className="w-full border py-3 rounded-lg font-medium hover:bg-gray-100 transition flex items-center justify-center gap-2"
        >
          <FcGoogle className="text-xl" />
          Daftar dengan Google
        </button>

        <p className="mt-6 text-center text-sm text-gray-700">
          Sudah punya akun?{' '}
          <a href="/auth/login" className="text-blue-600 hover:underline">
            Masuk di sini
          </a>
        </p>
      </div>
    </div>
  )
}
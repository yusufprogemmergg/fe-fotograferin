import apiClient from "./apiClient"

export interface Data {
  id: number
  name: string
  email: string
  role: "user" | "admin" | string
}

export interface LoginResponse {
  token: string
  data: Data
}

export interface RegisterResponse {
  token: string
  data: Data
}

export const AuthService = {
  login: async (data: { email: string; password: string }): Promise<LoginResponse> => {
    const res = await apiClient.post<LoginResponse>("/api/login", data, {
      headers: { "ngrok-skip-browser-warning": "1" },
    })
    return res.data
  },

  register: async (data: { name: string; email: string; password: string; role: "user" }): Promise<RegisterResponse> => {
    const res = await apiClient.post<RegisterResponse>("/api/register", data, {
      headers: { "ngrok-skip-browser-warning": "1" },
    })
    return res.data
  },
}

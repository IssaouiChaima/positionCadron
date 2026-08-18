import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

export const apiClient = axios.create({
  baseURL: API_URL,
})

export function getFileUrl(path: string | null): string | null {
  if (!path) return null
  return `${API_URL}/${path.replace(/\\/g, "/")}`
}

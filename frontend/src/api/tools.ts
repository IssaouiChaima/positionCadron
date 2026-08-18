import { apiClient } from "./client"
import { Tool } from "../types/tool"

export const toolsApi = {
  list: (params?: { search?: string }) =>
    apiClient.get<Tool[]>("/api/tools/", { params }).then((r) => r.data),
  getByMatricule: (matricule: string) =>
    apiClient.get<Tool>(`/api/tools/${matricule}`).then((r) => r.data),
  create: (data: {
    matricule: string
    machine_id: number
    dimension_cuivre?: string
    dimension_isolation?: string
  }) => apiClient.post<Tool>("/api/tools/", data).then((r) => r.data),
  update: (id: number, data: Partial<Tool> & { machine_id?: number }) =>
    apiClient.put<Tool>(`/api/tools/${id}`, data).then((r) => r.data),
  uploadPhoto: (id: number, file: File) => {
    const formData = new FormData()
    formData.append("file", file)
    return apiClient
      .post<Tool>(`/api/tools/${id}/photo`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data)
  },
  remove: (id: number) => apiClient.delete(`/api/tools/${id}`),
}

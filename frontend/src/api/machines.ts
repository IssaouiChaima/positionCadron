import { apiClient } from "./client"
import { Machine } from "../types/machine"

export const machinesApi = {
  list: () => apiClient.get<Machine[]>("/api/machines/").then((r) => r.data),
  get: (id: number) => apiClient.get<Machine>(`/api/machines/${id}`).then((r) => r.data),
  create: (data: { reference: string }) =>
    apiClient.post<Machine>("/api/machines/", data).then((r) => r.data),
  update: (id: number, data: Partial<Machine>) =>
    apiClient.put<Machine>(`/api/machines/${id}`, data).then((r) => r.data),
  remove: (id: number) => apiClient.delete(`/api/machines/${id}`),
}

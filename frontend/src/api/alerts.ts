import { apiClient } from "./client"
import { Alert } from "../types/alert"

export const alertsApi = {
  list: () => apiClient.get<Alert[]>("/api/alerts/").then((r) => r.data),
  get: (id: number) => apiClient.get<Alert>(`/api/alerts/${id}`).then((r) => r.data),
  create: (data: {
    tool_id: number
    description: string
    priority: string
    reporter_name?: string
  }) => apiClient.post<Alert>("/api/alerts/", data).then((r) => r.data),
  update: (id: number, data: { status?: string; admin_comment?: string }) =>
    apiClient.put<Alert>(`/api/alerts/${id}`, data).then((r) => r.data),
}

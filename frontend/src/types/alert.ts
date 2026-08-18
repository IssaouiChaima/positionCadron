export type AlertPriority = "faible" | "moyenne" | "urgente"
export type AlertStatus = "nouvelle" | "en_cours" | "resolue"

export interface Alert {
  id: number
  tool_id: number
  reporter_name: string | null
  description: string
  priority: AlertPriority
  status: AlertStatus
  admin_comment: string | null
  created_at: string
  updated_at: string
  resolved_at: string | null
}

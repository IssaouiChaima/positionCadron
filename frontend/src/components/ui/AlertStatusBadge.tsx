import { AlertStatus } from "../../types/alert"

const CONFIG: Record<AlertStatus, { label: string; className: string }> = {
  nouvelle: { label: "Nouvelle", className: "bg-status-service/10 text-status-service" },
  en_cours: { label: "En cours", className: "bg-safety-500/15 text-safety-600" },
  resolue: { label: "Résolue", className: "bg-status-available/10 text-status-available" },
}

export function AlertStatusBadge({ status }: { status: AlertStatus }) {
  const config = CONFIG[status]
  return <span className={`status-badge ${config.className}`}>{config.label}</span>
}

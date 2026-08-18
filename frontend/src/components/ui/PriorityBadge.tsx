import { AlertPriority } from "../../types/alert"

const PRIORITY_CONFIG: Record<AlertPriority, { label: string; className: string }> = {
  faible: { label: "Faible", className: "bg-slate-200 text-slate-700" },
  moyenne: { label: "Moyenne", className: "bg-safety-500/15 text-safety-600" },
  urgente: { label: "Urgente", className: "bg-status-out/10 text-status-out" },
}

export function PriorityBadge({ priority }: { priority: AlertPriority }) {
  const config = PRIORITY_CONFIG[priority]
  return <span className={`status-badge ${config.className}`}>{config.label}</span>
}

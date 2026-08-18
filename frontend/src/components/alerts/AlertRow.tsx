import { Link } from "react-router-dom"
import { Alert } from "../../types/alert"
import { PriorityBadge } from "../ui/PriorityBadge"
import { AlertStatusBadge } from "../ui/AlertStatusBadge"

export function AlertRow({ alert, toolMatricule }: { alert: Alert; toolMatricule?: string }) {
  return (
    <Link
      to={`/admin/alertes/${alert.id}`}
      className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3 last:border-0 hover:bg-slate-50"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-industrial-900">
          {toolMatricule ?? `Outil #${alert.tool_id}`}
          {alert.reporter_name && <span className="text-slate-400"> — {alert.reporter_name}</span>}
        </p>
        <p className="truncate text-xs text-slate-500">{alert.description}</p>
      </div>
      <PriorityBadge priority={alert.priority} />
      <AlertStatusBadge status={alert.status} />
    </Link>
  )
}

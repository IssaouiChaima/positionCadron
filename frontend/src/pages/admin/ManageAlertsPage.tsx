import { useEffect, useState } from "react"
import { alertsApi } from "../../api/alerts"
import { toolsApi } from "../../api/tools"
import { Alert } from "../../types/alert"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { AlertRow } from "../../components/alerts/AlertRow"

export default function ManageAlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [tools, setTools] = useState<Tool[]>([])
  const [statusFilter, setStatusFilter] = useState<string>("all")

  useEffect(() => {
    alertsApi.list().then(setAlerts)
    toolsApi.list().then(setTools)
  }, [])

  const filtered = alerts.filter((a) => statusFilter === "all" || a.status === statusFilter)

  function matriculeFor(toolId: number) {
    return tools.find((t) => t.id === toolId)?.matricule
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-industrial-900">Gestion des alertes</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="all">Toutes</option>
          <option value="nouvelle">Nouvelles</option>
          <option value="en_cours">En cours</option>
          <option value="resolue">Résolues</option>
        </select>
      </div>

      <Card>
        {filtered.length === 0 ? (
          <p className="p-4 text-sm text-slate-500">Aucune alerte.</p>
        ) : (
          filtered.map((a) => <AlertRow key={a.id} alert={a} toolMatricule={matriculeFor(a.tool_id)} />)
        )}
      </Card>
    </div>
  )
}

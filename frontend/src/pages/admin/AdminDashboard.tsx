import { useEffect, useState } from "react"
import { toolsApi } from "../../api/tools"
import { machinesApi } from "../../api/machines"
import { alertsApi } from "../../api/alerts"
import { Tool } from "../../types/tool"
import { Alert } from "../../types/alert"
import { Card } from "../../components/ui/Card"
import { AlertRow } from "../../components/alerts/AlertRow"

interface Stats {
  totalTools: number
  totalMachines: number
  openAlerts: number
  urgentAlerts: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentAlerts, setRecentAlerts] = useState<Alert[]>([])
  const [tools, setTools] = useState<Tool[]>([])

  useEffect(() => {
    Promise.all([toolsApi.list(), machinesApi.list(), alertsApi.list()]).then(
      ([toolsData, machinesData, alertsData]) => {
        setTools(toolsData)
        setRecentAlerts(alertsData.slice(0, 6))
        setStats({
          totalTools: toolsData.length,
          totalMachines: machinesData.length,
          openAlerts: alertsData.filter((a) => a.status !== "resolue").length,
          urgentAlerts: alertsData.filter((a) => a.priority === "urgente" && a.status !== "resolue").length,
        })
      }
    )
  }, [])

  const cards = stats
    ? [
        { label: "Outils", value: stats.totalTools },
        { label: "Machines", value: stats.totalMachines },
        { label: "Alertes ouvertes", value: stats.openAlerts },
        { label: "Alertes urgentes", value: stats.urgentAlerts, accent: true },
      ]
    : []

  function matriculeFor(toolId: number) {
    return tools.find((t) => t.id === toolId)?.matricule
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-industrial-900">Dashboard Admin</h1>

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{c.label}</p>
            <p className={`mt-1 text-3xl font-bold ${c.accent ? "text-status-out" : "text-industrial-900"}`}>
              {c.value}
            </p>
          </Card>
        ))}
      </div>

      <Card>
        <div className="border-b border-slate-100 px-4 py-3">
          <h2 className="font-semibold text-industrial-900">Dernières alertes</h2>
        </div>
        {recentAlerts.length === 0 ? (
          <p className="p-4 text-sm text-slate-500">Aucune alerte.</p>
        ) : (
          recentAlerts.map((a) => <AlertRow key={a.id} alert={a} toolMatricule={matriculeFor(a.tool_id)} />)
        )}
      </Card>
    </div>
  )
}

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { alertsApi } from "../../api/alerts"
import { toolsApi } from "../../api/tools"
import { Alert, AlertStatus } from "../../types/alert"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { PriorityBadge } from "../../components/ui/PriorityBadge"
import { AlertStatusBadge } from "../../components/ui/AlertStatusBadge"

export default function AlertDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [alert, setAlert] = useState<Alert | null>(null)
  const [tool, setTool] = useState<Tool | null>(null)
  const [comment, setComment] = useState("")

  function refresh() {
    if (!id) return
    alertsApi.get(Number(id)).then((a) => {
      setAlert(a)
      setComment(a.admin_comment ?? "")
      toolsApi.list().then((all) => setTool(all.find((t) => t.id === a.tool_id) ?? null))
    })
  }

  useEffect(refresh, [id])

  async function handleStatusChange(status: AlertStatus) {
    if (!alert) return
    await alertsApi.update(alert.id, { status })
    refresh()
  }

  async function handleSaveComment() {
    if (!alert) return
    await alertsApi.update(alert.id, { admin_comment: comment })
    refresh()
  }

  if (!alert) return <p className="text-sm text-slate-500">Chargement...</p>

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <button onClick={() => navigate(-1)} className="text-sm text-industrial-700 underline">
        ← Retour
      </button>

      <Card className="space-y-4 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-industrial-900">Alerte</h1>
            <p className="text-sm text-slate-500">Outil : {tool?.matricule ?? `#${alert.tool_id}`}</p>
            {alert.reporter_name && (
              <p className="text-sm text-slate-500">Signalée par : {alert.reporter_name}</p>
            )}
          </div>
          <div className="flex gap-2">
            <PriorityBadge priority={alert.priority} />
            <AlertStatusBadge status={alert.status} />
          </div>
        </div>

        <p className="text-sm text-slate-700">{alert.description}</p>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Statut</label>
          <div className="flex gap-2">
            {(["nouvelle", "en_cours", "resolue"] as AlertStatus[]).map((s) => (
              <Button
                key={s}
                variant={alert.status === s ? "primary" : "secondary"}
                onClick={() => handleStatusChange(s)}
              >
                {s === "nouvelle" ? "Nouvelle" : s === "en_cours" ? "En cours" : "Résolue"}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Commentaire admin</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <Button variant="secondary" className="mt-2" onClick={handleSaveComment}>
            Enregistrer le commentaire
          </Button>
        </div>
      </Card>
    </div>
  )
}

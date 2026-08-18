import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { toolsApi } from "../../api/tools"
import { alertsApi } from "../../api/alerts"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { AlertForm } from "../../components/alerts/AlertForm"

export default function ReportAlertPage() {
  const { matricule } = useParams<{ matricule: string }>()
  const navigate = useNavigate()
  const [tool, setTool] = useState<Tool | null>(null)

  useEffect(() => {
    if (matricule) toolsApi.getByMatricule(matricule).then(setTool)
  }, [matricule])

  if (!tool) return <p className="text-sm text-slate-500">Chargement...</p>

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold text-industrial-900">Signaler un problème</h1>
      <p className="text-slate-500">
        Outil : <span className="font-semibold text-industrial-900">{tool.matricule}</span>
      </p>
      <Card className="p-6">
        <AlertForm
          onSubmit={async (data) => {
            await alertsApi.create({ ...data, tool_id: tool.id })
            setTimeout(() => navigate(`/outils/${tool.matricule}`), 1200)
          }}
        />
      </Card>
    </div>
  )
}

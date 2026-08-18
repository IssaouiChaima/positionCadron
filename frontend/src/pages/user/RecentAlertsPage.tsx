import { useEffect, useState } from "react"
import { alertsApi } from "../../api/alerts"
import { Alert } from "../../types/alert"
import { Card } from "../../components/ui/Card"
import { PriorityBadge } from "../../components/ui/PriorityBadge"
import { AlertStatusBadge } from "../../components/ui/AlertStatusBadge"

export default function RecentAlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    alertsApi.list().then(setAlerts).finally(() => setIsLoading(false))
  }, [])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-industrial-900">Alertes récentes</h1>
      <p className="text-sm text-slate-500">
        Toutes les alertes signalées sur les outils (pas de compte utilisateur, donc pas de filtre par personne).
      </p>

      {isLoading ? (
        <p className="text-sm text-slate-500">Chargement...</p>
      ) : alerts.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune alerte signalée pour le moment.</p>
      ) : (
        <Card>
          {alerts.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3 last:border-0">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-industrial-900">
                  Alerte {a.reporter_name && <span className="text-slate-400">— {a.reporter_name}</span>}
                </p>
                <p className="truncate text-xs text-slate-500">{a.description}</p>
                {a.admin_comment && (
                  <p className="mt-1 text-xs italic text-slate-400">Commentaire admin : {a.admin_comment}</p>
                )}
              </div>
              <PriorityBadge priority={a.priority} />
              <AlertStatusBadge status={a.status} />
            </div>
          ))}
        </Card>
      )}
    </div>
  )
}

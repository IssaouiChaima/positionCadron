import { useEffect, useRef, useState } from "react"
import { alertsApi } from "../../api/alerts"
import { getFileUrl } from "../../api/client"
import { toolsApi } from "../../api/tools"
import { Alert } from "../../types/alert"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { AlertStatusBadge } from "../../components/ui/AlertStatusBadge"
import { ToolCard } from "../../components/tools/ToolCard"

const AUTO_SUBMIT_DELAY_MS = 250

export default function UserDashboard() {
  const scanInputRef = useRef<HTMLInputElement>(null)
  const scanDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [recentAlerts, setRecentAlerts] = useState<Alert[]>([])
  const [scanValue, setScanValue] = useState("")
  const [lastScanned, setLastScanned] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [tools, setTools] = useState<Tool[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [scanError, setScanError] = useState<string | null>(null)

  useEffect(() => {
    alertsApi.list().then((data) => setRecentAlerts(data.slice(0, 5)))
  }, [])

  useEffect(() => {
    scanInputRef.current?.focus()
    return () => {
      if (scanDebounceRef.current) clearTimeout(scanDebounceRef.current)
    }
  }, [])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(true)
      toolsApi
        .list({ search: search || undefined })
        .then(setTools)
        .finally(() => setIsLoading(false))
    }, 300)

    return () => clearTimeout(timeout)
  }, [search])

  function submitScan(rawValue: string) {
    const matricule = rawValue.trim()
    if (!matricule) return

    if (scanDebounceRef.current) clearTimeout(scanDebounceRef.current)
    setLastScanned(matricule)
    setScanValue("")
    setScanError(null)

    toolsApi
      .getByMatricule(matricule)
      .then((tool) => setSelectedTool(tool))
      .catch(() => setScanError("Aucun outil trouvé pour ce matricule."))
  }

  function handleScanChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value
    setScanValue(newValue)

    if (scanDebounceRef.current) clearTimeout(scanDebounceRef.current)
    scanDebounceRef.current = setTimeout(() => submitScan(newValue), AUTO_SUBMIT_DELAY_MS)
  }

  function handleScanKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault()
      submitScan(scanValue)
    }
  }

  const selectedPhotoUrl = selectedTool ? getFileUrl(selectedTool.photo_path) : null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-industrial-900">Tableau de bord</h1>
        <p className="text-slate-500">Scanner un outil et rechercher rapidement.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4 p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📶</span>
            <h2 className="text-xl font-semibold text-industrial-900">Barcode Scanner</h2>
          </div>

          <input
            ref={scanInputRef}
            value={scanValue}
            onChange={handleScanChange}
            onKeyDown={handleScanKeyDown}
            onBlur={() => setTimeout(() => scanInputRef.current?.focus(), 50)}
            autoFocus
            className="w-full rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 text-center text-lg font-mono tracking-wide text-industrial-900 focus:border-industrial-700 focus:outline-none"
            placeholder="En attente d'un scan..."
          />

          {lastScanned && <p className="text-xs text-slate-400">Dernier scan : {lastScanned}</p>}
          {scanError && <p className="text-sm text-status-out">{scanError}</p>}

          <p className="text-sm text-slate-600">
            Scanne le code barre sur le téléphone appairé en Bluetooth. Le résultat s'affiche ici, sans quitter la page.
          </p>
        </Card>

        <Card className="space-y-4 p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔍</span>
            <h2 className="text-xl font-semibold text-industrial-900">Rechercher un outil</h2>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Matricule (ex: OUT-001)"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm"
          />

          {isLoading ? (
            <p className="text-sm text-slate-500">Recherche...</p>
          ) : tools.length === 0 ? (
            <p className="text-sm text-slate-500">Aucun outil trouvé.</p>
          ) : (
            <div className="grid gap-3">
              {tools.slice(0, 4).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card>
        <div className="border-b border-slate-100 px-4 py-3">
          <h2 className="font-semibold text-industrial-900">Dernières alertes signalées</h2>
        </div>
        {recentAlerts.length === 0 ? (
          <p className="p-4 text-sm text-slate-500">Aucune alerte pour le moment.</p>
        ) : (
          recentAlerts.map((a) => (
            <div key={a.id} className="flex items-center justify-between border-b border-slate-100 px-4 py-3 last:border-0">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-industrial-900">{a.description}</p>
                {a.reporter_name && <p className="text-xs text-slate-400">— {a.reporter_name}</p>}
              </div>
              <AlertStatusBadge status={a.status} />
            </div>
          ))
        )}
      </Card>

      {selectedTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <h3 className="text-lg font-semibold text-industrial-900">Résultat du scan</h3>
              <button
                onClick={() => setSelectedTool(null)}
                className="rounded-full border border-slate-200 px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
              >
                Fermer
              </button>
            </div>

            <div className="max-h-[80vh] overflow-y-auto">
              <div className="h-52 bg-slate-100">
                {selectedPhotoUrl ? (
                  <img src={selectedPhotoUrl} alt={selectedTool.matricule} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">Pas de photo</div>
                )}
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Matricule</p>
                  <h4 className="text-2xl font-bold text-industrial-900">{selectedTool.matricule}</h4>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Machine</p>
                    <p className="font-medium text-industrial-900">{selectedTool.machine.reference}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Dimension cuivre</p>
                    <p className="font-medium text-industrial-900">{selectedTool.dimension_cuivre ?? "—"}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Dimension isolation</p>
                    <p className="font-medium text-industrial-900">{selectedTool.dimension_isolation ?? "—"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

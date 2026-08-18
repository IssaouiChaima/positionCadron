import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { toolsApi } from "../../api/tools"
import { getFileUrl } from "../../api/client"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"

export default function ToolDetailsPage() {
  const { matricule } = useParams<{ matricule: string }>()
  const [tool, setTool] = useState<Tool | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!matricule) return
    setIsLoading(true)
    setError(null)
    toolsApi
      .getByMatricule(matricule)
      .then(setTool)
      .catch(() => setError("Aucun outil trouvé avec ce matricule."))
      .finally(() => setIsLoading(false))
  }, [matricule])

  if (isLoading) return <p className="text-sm text-slate-500">Chargement...</p>

  if (error || !tool) {
    return (
      <Card className="p-6 text-center">
        <p className="text-status-out">{error}</p>
        <Link to="/recherche" className="mt-3 inline-block text-sm text-industrial-700 underline">
          Retour à la recherche
        </Link>
      </Card>
    )
  }

  const photoUrl = getFileUrl(tool.photo_path)

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Card className="overflow-hidden">
        <div className="h-56 bg-slate-100">
          {photoUrl ? (
            <img src={photoUrl} alt={tool.matricule} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">Pas de photo</div>
          )}
        </div>
        <div className="space-y-4 p-6">
          <dl className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-sm">
            <div>
              <dt className="text-slate-500">Matricule</dt>
              <dd className="text-2xl font-bold text-blue-700">{tool.matricule}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Machine</dt>
              <dd className="text-2xl font-bold text-industrial-900">{tool.machine.reference}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Dimension cuivre</dt>
              <dd className="text-xl font-semibold text-industrial-900">{tool.dimension_cuivre ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Dimension isolation</dt>
              <dd className="text-xl font-semibold text-industrial-900">{tool.dimension_isolation ?? "—"}</dd>
            </div>
          </dl>

          <Link to={`/outils/${tool.matricule}/signaler`}>
            <Button variant="danger" className="w-full">
              🚨 Signaler un problème
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

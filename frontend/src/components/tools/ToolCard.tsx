import { Link } from "react-router-dom"
import { Tool } from "../../types/tool"
import { Card } from "../ui/Card"
import { getFileUrl } from "../../api/client"

export function ToolCard({ tool }: { tool: Tool }) {
  const photoUrl = getFileUrl(tool.photo_path)

  return (
    <Link to={`/outils/${tool.matricule}`}>
      <Card className="flex items-center gap-4 p-4 transition-shadow hover:shadow-md">
        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
          {photoUrl ? (
            <img src={photoUrl} alt={tool.matricule} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
              Pas de photo
            </div>
          )}
        </div>
        <div className="flex-1">
          <p className="font-semibold text-industrial-900">{tool.matricule}</p>
          <p className="text-sm text-slate-500">Machine {tool.machine.reference}</p>
        </div>
      </Card>
    </Link>
  )
}

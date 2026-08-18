import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toolsApi } from "../../api/tools"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"

export default function ManageToolsPage() {
  const [tools, setTools] = useState<Tool[]>([])

  function refresh() {
    toolsApi.list().then(setTools)
  }

  useEffect(refresh, [])

  async function handleDelete(id: number) {
    if (!confirm("Supprimer cet outil ?")) return
    await toolsApi.remove(id)
    refresh()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-industrial-900">Gestion des outils</h1>
        <Link to="/admin/outils/nouveau">
          <Button>+ Ajouter un outil</Button>
        </Link>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Matricule</th>
              <th className="px-4 py-3">Machine</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.id} className="border-b border-slate-50 last:border-0">
                <td className="px-4 py-3 font-medium text-industrial-900">{tool.matricule}</td>
                <td className="px-4 py-3 text-slate-600">Machine {tool.machine.reference}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <Link to={`/admin/outils/${tool.id}/modifier`} className="text-sm text-industrial-700 underline">
                    Modifier
                  </Link>
                  <button onClick={() => handleDelete(tool.id)} className="text-sm text-status-out underline">
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

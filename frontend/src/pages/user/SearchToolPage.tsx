import { useEffect, useState } from "react"
import { toolsApi } from "../../api/tools"
import { Tool } from "../../types/tool"
import { ToolCard } from "../../components/tools/ToolCard"

export default function SearchToolPage() {
  const [search, setSearch] = useState("")
  const [tools, setTools] = useState<Tool[]>([])
  const [isLoading, setIsLoading] = useState(true)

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

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-industrial-900">Rechercher un outil</h1>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Matricule (ex: OUT-001)"
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm sm:max-w-md"
      />

      {isLoading ? (
        <p className="text-sm text-slate-500">Recherche...</p>
      ) : tools.length === 0 ? (
        <p className="text-sm text-slate-500">Aucun outil trouvé.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  )
}

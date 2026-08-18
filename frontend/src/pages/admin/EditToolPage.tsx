import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { machinesApi } from "../../api/machines"
import { toolsApi } from "../../api/tools"
import { Machine } from "../../types/machine"
import { Tool } from "../../types/tool"
import { Card } from "../../components/ui/Card"
import { ToolForm } from "../../components/tools/ToolForm"
import { Button } from "../../components/ui/Button"

export default function EditToolPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [machines, setMachines] = useState<Machine[]>([])
  const [tool, setTool] = useState<Tool | null>(null)
  const [photoFile, setPhotoFile] = useState<File | null>(null)

  useEffect(() => {
    machinesApi.list().then(setMachines)
    // On récupère l'outil via la liste complète (pas de GET /tools/{id} exposé, seulement par matricule)
    toolsApi.list().then((all) => setTool(all.find((t) => t.id === Number(id)) ?? null))
  }, [id])

  if (!tool || machines.length === 0) return <p className="text-sm text-slate-500">Chargement...</p>

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold text-industrial-900">Modifier l'outil {tool.matricule}</h1>

      <Card className="p-6">
        <ToolForm
          machines={machines}
          initialValues={tool}
          submitLabel="Enregistrer les modifications"
          onSubmit={async (data) => {
            await toolsApi.update(tool.id, data)
            navigate("/admin/outils")
          }}
        />
      </Card>

      <Card className="space-y-3 p-6">
        <p className="text-sm font-medium text-slate-700">Photo de l'outil</p>
        <input type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)} />
        <Button
          variant="secondary"
          disabled={!photoFile}
          onClick={async () => {
            if (photoFile) {
              await toolsApi.uploadPhoto(tool.id, photoFile)
              navigate("/admin/outils")
            }
          }}
        >
          Envoyer la photo
        </Button>
      </Card>
    </div>
  )
}

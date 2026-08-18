import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { machinesApi } from "../../api/machines"
import { toolsApi } from "../../api/tools"
import { Machine } from "../../types/machine"
import { Card } from "../../components/ui/Card"
import { ToolForm } from "../../components/tools/ToolForm"
import { Button } from "../../components/ui/Button"

export default function AddToolPage() {
  const navigate = useNavigate()
  const [machines, setMachines] = useState<Machine[]>([])
  const [photoFile, setPhotoFile] = useState<File | null>(null)

  useEffect(() => {
    machinesApi.list().then(setMachines)
  }, [])

  if (machines.length === 0) {
    return <p className="text-sm text-slate-500">Crée d'abord au moins une machine.</p>
  }

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold text-industrial-900">Ajouter un outil</h1>
      <Card className="p-6">
        <ToolForm
          machines={machines}
          submitLabel="Créer l'outil"
          onSubmit={async (data) => {
            const createdTool = await toolsApi.create(data)
            if (photoFile) {
              await toolsApi.uploadPhoto(createdTool.id, photoFile)
            }
            navigate("/admin/outils")
          }}
        />
      </Card>

      <Card className="space-y-3 p-6">
        <p className="text-sm font-medium text-slate-700">Photo de l'outil</p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border file:border-slate-300 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-slate-700"
        />
      </Card>
    </div>
  )
}

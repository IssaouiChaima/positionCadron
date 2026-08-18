import { useEffect, useState, FormEvent } from "react"
import { machinesApi } from "../../api/machines"
import { Machine } from "../../types/machine"
import { Card } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"

export default function ManageMachinesPage() {
  const [machines, setMachines] = useState<Machine[]>([])
  const [reference, setReference] = useState("")

  function refresh() {
    machinesApi.list().then(setMachines)
  }

  useEffect(refresh, [])

  async function handleCreate(e: FormEvent) {
    e.preventDefault()
    await machinesApi.create({ reference })
    setReference("")
    refresh()
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer cette machine ?")) return
    await machinesApi.remove(id)
    refresh()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold text-industrial-900">Gestion des machines</h1>
        <Card>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Matricule machine</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {machines.map((m) => (
                <tr key={m.id} className="border-b border-slate-50 last:border-0">
                  <td className="px-4 py-3 font-medium text-industrial-900">{m.reference}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleDelete(m.id)} className="text-sm text-status-out underline">
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <Card className="h-fit p-6">
        <h2 className="mb-4 font-semibold text-industrial-900">Ajouter une machine</h2>
        <form onSubmit={handleCreate} className="space-y-3">
          <input
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Matricule (ex: MCH-01)"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <Button type="submit" className="w-full">Créer</Button>
        </form>
      </Card>
    </div>
  )
}

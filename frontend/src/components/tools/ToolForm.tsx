import { useState, FormEvent } from "react"
import { Machine } from "../../types/machine"
import { Tool } from "../../types/tool"
import { Button } from "../ui/Button"

interface ToolFormProps {
  machines: Machine[]
  initialValues?: Partial<Tool>
  onSubmit: (data: {
    matricule: string
    machine_id: number
    dimension_cuivre?: string
    dimension_isolation?: string
  }) => Promise<void>
  submitLabel: string
}

export function ToolForm({ machines, initialValues, onSubmit, submitLabel }: ToolFormProps) {
  const [matricule, setMatricule] = useState(initialValues?.matricule ?? "")
  const [machineId, setMachineId] = useState(initialValues?.machine?.id ?? machines[0]?.id ?? 0)
  const [cuivre, setCuivre] = useState(initialValues?.dimension_cuivre ?? "")
  const [isolation, setIsolation] = useState(initialValues?.dimension_isolation ?? "")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)
    try {
      await onSubmit({
        matricule,
        machine_id: Number(machineId),
        dimension_cuivre: cuivre || undefined,
        dimension_isolation: isolation || undefined,
      })
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Une erreur est survenue")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="rounded-md bg-red-50 p-3 text-sm text-status-out">{error}</p>}

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Matricule</label>
        <input
          value={matricule}
          onChange={(e) => setMatricule(e.target.value)}
          placeholder="OUT-001"
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Machine</label>
        <select
          value={machineId}
          onChange={(e) => setMachineId(Number(e.target.value))}
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {machines.map((m) => (
            <option key={m.id} value={m.id}>
              {m.reference}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Dimension cuivre</label>
          <input
            value={cuivre}
            onChange={(e) => setCuivre(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Dimension isolation</label>
          <input
            value={isolation}
            onChange={(e) => setIsolation(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Enregistrement..." : submitLabel}
      </Button>
    </form>
  )
}

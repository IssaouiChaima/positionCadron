import { useState, FormEvent } from "react"
import { AlertPriority } from "../../types/alert"
import { Button } from "../ui/Button"

interface AlertFormProps {
  onSubmit: (data: {
    description: string
    priority: AlertPriority
    reporter_name?: string
  }) => Promise<void>
}

export function AlertForm({ onSubmit }: AlertFormProps) {
  const [reporterName, setReporterName] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<AlertPriority>("moyenne")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)
    try {
      await onSubmit({ description, priority, reporter_name: reporterName || undefined })
      setSuccess(true)
      setDescription("")
      setPriority("moyenne")
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Impossible d'envoyer l'alerte")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {success && (
        <p className="rounded-md bg-status-available/10 p-3 text-sm text-status-available">
          Alerte envoyée à l'administrateur.
        </p>
      )}
      {error && <p className="rounded-md bg-red-50 p-3 text-sm text-status-out">{error}</p>}

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Ton nom (optionnel)</label>
        <input
          value={reporterName}
          onChange={(e) => setReporterName(e.target.value)}
          placeholder="Pour que l'admin sache qui a signalé"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Description du problème</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Priorité</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as AlertPriority)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="faible">Faible</option>
          <option value="moyenne">Moyenne</option>
          <option value="urgente">Urgente</option>
        </select>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Envoi..." : "🚨 Signaler le problème"}
      </Button>
    </form>
  )
}

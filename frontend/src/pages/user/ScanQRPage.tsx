import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Card } from "../../components/ui/Card"

// Délai d'inactivité (ms) après lequel on considère le scan terminé,
// même si l'appareil n'envoie pas de touche Entrée à la fin.
const AUTO_SUBMIT_DELAY_MS = 250

/**
 * Page de scan via un téléphone/scanner appairé en Bluetooth (mode "clavier" HID).
 * Le téléphone "tape" le matricule scanné comme s'il était saisi au clavier.
 * On capte cette saisie dans un champ toujours actif, sans utiliser la webcam,
 * et on navigue automatiquement dès que la frappe s'arrête (ou sur Entrée si
 * l'appareil en envoie une) — sans action manuelle requise.
 */
export default function ScanQRPage() {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [value, setValue] = useState("")
  const [lastScanned, setLastScanned] = useState<string | null>(null)

  // Garde le champ toujours actif pour recevoir la saisie du scanner
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    // Nettoie le minuteur en attente si le composant est démonté en cours de route
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  function refocus() {
    // Léger délai pour laisser le temps au navigateur de finir son cycle de clic/blur
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function submitScan(rawValue: string) {
    const matricule = rawValue.trim()
    if (!matricule) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    setLastScanned(matricule)
    setValue("")
    navigate(`/outils/${matricule}`)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value
    setValue(newValue)

    // Redémarre le minuteur à chaque frappe : si aucune nouvelle frappe n'arrive
    // pendant AUTO_SUBMIT_DELAY_MS, on considère le scan terminé et on valide seul.
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => submitScan(newValue), AUTO_SUBMIT_DELAY_MS)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Si l'appareil envoie bien un Entrée, on valide immédiatement (pas besoin d'attendre le délai)
    if (e.key === "Enter") {
      e.preventDefault()
      submitScan(value)
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold text-industrial-900">Barcode Scanner</h1>

      <Card className="space-y-4 p-6 text-center">
        <p className="text-5xl">📶</p>
        

        {/* Champ toujours actif : reçoit la saisie du scanner et valide seul */}
        <input

        
        ref={inputRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={refocus}
          autoFocus
          className="w-full rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 text-center text-lg font-mono tracking-wide text-industrial-900 focus:border-industrial-700 focus:outline-none"
          placeholder="En attente d'un scan..."
        />

        {lastScanned && (
          <p className="text-xs text-slate-400">Dernier scan : {lastScanned}</p>
        )}
      </Card>

      <Card className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Configuration requise (une fois)</p>
        <ol className="mt-2 list-decimal space-y-1 pl-4 text-sm text-slate-600">
          <li>Appairer le téléphone au PC via Bluetooth (Paramètres → Bluetooth).</li>
          <li>Sur le téléphone, utiliser une app de scan configurée en mode "clavier Bluetooth" (HID).</li>
          <li>Ouvrir cette page sur le PC : le champ ci-dessus reste actif et reçoit chaque scan.</li>
        </ol>
      </Card>
    </div>
  )
}

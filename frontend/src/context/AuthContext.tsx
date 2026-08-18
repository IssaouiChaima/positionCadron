import { createContext, useContext, useEffect, useState, ReactNode } from "react"

export type AppMode = "admin" | "user"

interface AuthContextValue {
  mode: AppMode
  isAdmin: boolean
  setMode: (mode: AppMode) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const STORAGE_KEY = "position_cadron_mode"

/**
 * Pas de compte, pas de mot de passe : l'accès est libre sur les deux interfaces.
 * Ce contexte retient juste quel écran afficher (Utilisateur ou Admin),
 * choisi via un sélecteur dans la barre de navigation.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<AppMode>(() => {
    return (localStorage.getItem(STORAGE_KEY) as AppMode) || "user"
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode)
  }, [mode])

  function setMode(newMode: AppMode) {
    setModeState(newMode)
  }

  return (
    <AuthContext.Provider value={{ mode, isAdmin: mode === "admin", setMode }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>")
  return ctx
}

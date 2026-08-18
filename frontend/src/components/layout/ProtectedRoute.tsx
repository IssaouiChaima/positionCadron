import { ReactNode } from "react"
import { useAuth } from "../../context/AuthContext"

interface ProtectedRouteProps {
  children: ReactNode
  adminOnly?: boolean
}

/**
 * Il n'y a plus de connexion : ce composant sert uniquement à masquer
 * les écrans admin si le sélecteur de mode est sur "Utilisateur",
 * pas à protéger un accès réel (l'API elle-même est ouverte).
 */
export function ProtectedRoute({ children, adminOnly = false }: ProtectedRouteProps) {
  const { isAdmin } = useAuth()

  if (adminOnly && !isAdmin) {
    return (
      <div className="p-8 text-center text-slate-500">
        Bascule sur le mode "Admin" en haut à droite pour accéder à cet écran.
      </div>
    )
  }

  return <>{children}</>
}

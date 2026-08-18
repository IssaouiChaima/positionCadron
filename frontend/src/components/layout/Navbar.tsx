import { NavLink } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

export function Navbar() {
  const { mode, isAdmin, setMode } = useAuth()

  const userLinks = [
    { to: "/", label: "Tableau de bord" },
    { to: "/alertes-recentes", label: "Alertes récentes" },
  ]

  const adminLinks = [
    { to: "/admin", label: "Dashboard admin" },
    { to: "/admin/outils", label: "Outils" },
    { to: "/admin/machines", label: "Machines" },
    { to: "/admin/alertes", label: "Alertes" },
  ]

  const links = isAdmin ? adminLinks : userLinks

  return (
    <header className="border-b border-blue-200 bg-industrial-900 text-slate-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
        <div className="flex items-center gap-4">
          <img src="/leoni-logo.svg" alt="LEONI" className="h-10 w-auto rounded-sm object-contain" />
          <nav className="hidden gap-1 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/" || link.to === "/admin"}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? "bg-white text-industrial-900" : "text-blue-100 hover:bg-industrial-800"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-industrial-800 p-1">
          <button
            onClick={() => setMode("user")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === "user" ? "bg-white text-industrial-900" : "text-blue-100"
            }`}
          >
            Utilisateur
          </button>
          <button
            onClick={() => setMode("admin")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === "admin" ? "bg-white text-industrial-900" : "text-blue-100"
            }`}
          >
            Admin
          </button>
        </div>
      </div>
    </header>
  )
}

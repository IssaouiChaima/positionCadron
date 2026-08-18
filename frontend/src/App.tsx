import { Routes, Route } from "react-router-dom"
import { Layout } from "./components/layout/Layout"
import { ProtectedRoute } from "./components/layout/ProtectedRoute"

import UserDashboard from "./pages/user/UserDashboard"
import ScanQRPage from "./pages/user/ScanQRPage"
import SearchToolPage from "./pages/user/SearchToolPage"
import ToolDetailsPage from "./pages/user/ToolDetailsPage"
import ReportAlertPage from "./pages/user/ReportAlertPage"
import RecentAlertsPage from "./pages/user/RecentAlertsPage"

import AdminDashboard from "./pages/admin/AdminDashboard"
import ManageToolsPage from "./pages/admin/ManageToolsPage"
import AddToolPage from "./pages/admin/AddToolPage"
import EditToolPage from "./pages/admin/EditToolPage"
import ManageMachinesPage from "./pages/admin/ManageMachinesPage"
import ManageAlertsPage from "./pages/admin/ManageAlertsPage"
import AlertDetailsPage from "./pages/admin/AlertDetailsPage"

// Accès libre : pas de compte ni de mot de passe. Le sélecteur de mode
// (Utilisateur / Admin) dans la Navbar détermine simplement quel menu afficher.

export default function App() {
  return (
    <Routes>
      {/* Espace utilisateur */}
      <Route path="/" element={<Layout><UserDashboard /></Layout>} />
      <Route path="/scan" element={<Layout><ScanQRPage /></Layout>} />
      <Route path="/recherche" element={<Layout><SearchToolPage /></Layout>} />
      <Route path="/outils/:matricule" element={<Layout><ToolDetailsPage /></Layout>} />
      <Route path="/outils/:matricule/signaler" element={<Layout><ReportAlertPage /></Layout>} />
      <Route path="/alertes-recentes" element={<Layout><RecentAlertsPage /></Layout>} />

      {/* Espace admin — visible seulement si le sélecteur de mode est sur "Admin" */}
      <Route path="/admin" element={<Layout><ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute></Layout>} />
      <Route path="/admin/outils" element={<Layout><ProtectedRoute adminOnly><ManageToolsPage /></ProtectedRoute></Layout>} />
      <Route path="/admin/outils/nouveau" element={<Layout><ProtectedRoute adminOnly><AddToolPage /></ProtectedRoute></Layout>} />
      <Route path="/admin/outils/:id/modifier" element={<Layout><ProtectedRoute adminOnly><EditToolPage /></ProtectedRoute></Layout>} />
      <Route path="/admin/machines" element={<Layout><ProtectedRoute adminOnly><ManageMachinesPage /></ProtectedRoute></Layout>} />
      <Route path="/admin/alertes" element={<Layout><ProtectedRoute adminOnly><ManageAlertsPage /></ProtectedRoute></Layout>} />
      <Route path="/admin/alertes/:id" element={<Layout><ProtectedRoute adminOnly><AlertDetailsPage /></ProtectedRoute></Layout>} />
    </Routes>
  )
}

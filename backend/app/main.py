import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.config import settings
from app.routers import machines, tools, alerts

app = FastAPI(
    title="Position Cadron API",
    description="API de gestion des outils de serrage industriels — accès libre, sans authentification",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN, "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sert les photos et QR codes comme fichiers statiques (ex: /uploads/tools/OUT-001_xxx.jpg)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
app.mount("/qrcodes", StaticFiles(directory="qrcodes"), name="qrcodes")

app.include_router(machines.router)
app.include_router(tools.router)
app.include_router(alerts.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}


# --- Sert l'interface React déjà compilée (frontend/dist), pour n'avoir qu'un
# seul processus à lancer en production (plus besoin de "npm run dev" séparé).
# Voir docs/BUILD_ET_LANCEMENT.md pour générer ce dossier dist/.
FRONTEND_DIST = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")

if os.path.isdir(FRONTEND_DIST):
    app.mount("/assets", StaticFiles(directory=os.path.join(FRONTEND_DIST, "assets")), name="frontend-assets")

    @app.get("/{full_path:path}")
    def serve_frontend(full_path: str):
        """
        Sert index.html pour toute route qui n'est ni une route API, ni un fichier
        statique existant — nécessaire pour que les routes React (ex: /admin/outils)
        fonctionnent même après un rafraîchissement de page (F5).
        """
        candidate = os.path.join(FRONTEND_DIST, full_path)
        if full_path and os.path.isfile(candidate):
            return FileResponse(candidate)
        return FileResponse(os.path.join(FRONTEND_DIST, "index.html"))
else:
    @app.get("/")
    def root():
        return {
            "message": "Position Cadron API is running (frontend/dist introuvable — "
            "lance 'npm run build' dans frontend/ pour servir l'interface depuis ce port)"
        }

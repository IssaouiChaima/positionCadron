import qrcode
import os

from app.config import settings

QRCODES_DIR = "qrcodes"


def generate_qrcode_for_tool(matricule: str) -> str:
    """
    Génère une image QR Code contenant uniquement le matricule de l'outil,
    l'enregistre sur disque, et retourne le chemin relatif du fichier.
    """
    os.makedirs(QRCODES_DIR, exist_ok=True)
    img = qrcode.make(matricule)
    filename = f"{matricule}.png"
    filepath = os.path.join(QRCODES_DIR, filename)
    img.save(filepath)
    return filepath

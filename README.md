# Position Cadron

Application web interne de gestion des outils de serrage industriels, avec identification par QR Code (scan Bluetooth) et accès libre (sans compte ni mot de passe).

## Structure

```
position-cadron/
├── backend/     API FastAPI (Python) + modèles SQLAlchemy
├── frontend/    Application React + TypeScript + Vite
└── docs/        Schéma SQL de référence
```

## Ce qui est prêt

- Backend complet : machines, outils, alertes (CRUD), upload photo, génération QR Code — **API ouverte, sans authentification**
- Frontend complet : toutes les pages utilisateur et admin, avec un **sélecteur de mode** (Utilisateur / Admin) dans la barre de navigation, sans mot de passe ni compte
- Scan QR via téléphone/scanner appairé en **Bluetooth (mode clavier HID)** : pas de webcam, le champ de scan capte directement la saisie envoyée par le téléphone
- Base MySQL `position_cadron` : script `docs/schema.sql`
- **Machines simplifiées** : juste un matricule (`reference`), pas de nom ni description
- **Alertes simplifiées** : pas de "type" — juste une description libre, une priorité, et un nom de signalant optionnel (`reporter_name`)

## Choix assumé : pas de sécurité applicative

L'accès n'est protégé ni côté frontend ni côté API. C'est adapté à un réseau local fermé d'usine, mais concrètement :
- N'importe qui sur le réseau local peut appeler l'API et modifier les données (y compris passer en mode Admin dans l'interface)
- Le sélecteur "Utilisateur / Admin" est un confort d'affichage, pas une protection

La table `users` et le code d'authentification JWT (`app/core/security.py`, `app/core/dependencies.py`) sont conservés dans le backend mais non branchés, au cas où l'authentification serait réactivée plus tard.

## Installation initiale (une seule fois)

### Base de données
```bash
mysql -u root -p < docs/schema.sql
```
*(ou via phpMyAdmin si tu utilises XAMPP : colle le contenu de `docs/schema.sql` dans l'onglet SQL)*

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # ou source venv/Scripts/activate sous Git Bash
pip install -r requirements.txt
cp .env.example .env           # puis renseigner DATABASE_URL et SECRET_KEY
python init_db.py
```

### Frontend
```bash
cd frontend
npm install
npm run build
```
Ça génère `frontend/dist/` — l'interface compilée, déjà incluse dans cette archive. À refaire uniquement si tu modifies le code du frontend plus tard.

## Lancement au quotidien (après l'installation initiale)

Double-clique sur **`lancer-position-cadron.bat`** à la racine du projet. Ça démarre le serveur et ouvre automatiquement `http://localhost:8000` dans le navigateur — un seul port pour l'API et l'interface, plus besoin de lancer deux terminaux séparés.

Détails et transformation en `.exe` : voir `docs/BUILD_ET_LANCEMENT.md`.

<details>
<summary>Lancement manuel (mode développement, avec rechargement à chaud)</summary>

```bash
cd backend
venv\Scripts\activate
python run.py
```
Puis dans un second terminal :
```bash
cd frontend
npm run dev
```
Application sur http://localhost:5173, API sur http://localhost:8000/docs.
</details>

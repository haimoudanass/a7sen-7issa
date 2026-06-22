# A7san 7isa

Plateforme éducative marocaine pour la révision du bac : examens PDF, assistant IA, soutien scolaire et bibliothèques.

## Structure

- `a7san-frontend/` — React + Vite + Tailwind
- `a7san_backend/` — Django 4.2 + DRF + JWT + MySQL

## Prérequis

- Node.js 18+
- Python 3.12
- MySQL 8.x

## Installation

### Backend

```bash
cd a7san_backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
copy .env.example .env       # puis ajouter GEMINI_API_KEY
python manage.py migrate
python manage.py seed_tutoring
python manage.py runserver
```

### Frontend

```bash
cd a7san-frontend
npm install
copy .env.example .env
npm run dev
```

## Comptes démo

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Étudiant | `student@a7san.ma` | `student1234` |
| Professeur | `prof.math@a7san.ma` | `prof1234` |

## Licence

Projet académique — EMSI / PFAA.

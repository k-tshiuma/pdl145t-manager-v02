# PDL145 Territoires Manager V2 - French Edition

Système de gestion complet des administrateurs pour PDL145 Territoires, avec interface entièrement en français, hachage des mots de passe (bcrypt), et journal d'audit complet.

## 🚀 Caractéristiques

- ✅ **Interface entièrement en français** - Tous les textes et labels en français
- ✅ **Authentification sécurisée** - Hachage bcrypt + JWT tokens
- ✅ **Audit complet** - Journal des actions de tous les administrateurs
- ✅ **Gestion d'administrateurs** - CRUD complet avec rôles (Super administrateur, Modérateur, Utilisateur)
- ✅ **Rôles et permissions** - Contrôle d'accès basé sur les rôles (RBAC)
- ✅ **Interface réactive** - Design moderne avec Tailwind CSS
- ✅ **Base de données sécurisée** - MySQL avec validation complète

## 📋 Prérequis

- Node.js 16+ et npm
- PHP/Apache (XAMPP)
- MySQL/MariaDB
- Git

## 🔧 Installation

### 1. Setup de la base de données

```bash
# Ouvrir MySQL depuis XAMPP
# Exécuter le fichier DATABASE_SETUP.sql

mysql -u root < DATABASE_SETUP.sql
```

Ou via phpMyAdmin:
1. Créer une nouvelle base de données: `pdl145territoires`
2. Importer le fichier `DATABASE_SETUP.sql`

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm start
```

Le serveur backend écoute sur `http://localhost:8082`

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

L'application frontend s'ouvrira sur `http://localhost:5173`

## 📚 Structure du projet

```
pdl145t-manager-v02/
├── backend/
│   ├── server.js          # Serveur Express principal
│   ├── auditLog.js        # Module de journal d'audit
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── App.tsx            # Composant racine
│   ├── index.tsx          # Point d'entrée
│   ├── types.ts           # Types TypeScript
│   ├── components/        # Composants réutilisables
│   │   └── Disposition.tsx # Layout principal
│   ├── pages/             # Pages de l'application
│   │   ├── Connexion.tsx
│   │   ├── Tableau.tsx
│   │   └── GererAdministrateurs.tsx
│   ├── services/          # Services API
│   │   └── api.ts
│   └── package.json
├── DATABASE_SETUP.sql     # Script de création BD
└── README.md
```

## 🔑 Rôles et permissions

### Super administrateur
- Accès complet au système
- Gestion des administrateurs (CRUD)
- Consultation du journal d'audit complet
- Consultation de son activité

### Modérateur
- Accès au tableau de bord
- Consultation de son activité
- Lecture seule sur les administrateurs

### Utilisateur
- Accès au tableau de bord
- Consultation de son activité

## 🔐 Sécurité

### Authentification
- Hachage des mots de passe avec **bcrypt** (salage 10)
- Tokens JWT avec expiration 24h
- Protection CORS configurée

### Base de données
- Validation des entrées sur tous les endpoints
- Soft delete (désactivation) des administrateurs
- Audit logging de toutes les actions
- Prepared statements contre les injections SQL

### Frontend
- Stockage sécurisé des tokens (localStorage)
- Routes protégées avec vérification de rôle
- Masquage des données sensibles

## 📊 Journal d'audit

Le système enregistre automatiquement :
- **Authentification** - Connexions réussies/échouées
- **Création** - Nouveaux administrateurs créés
- **Modification** - Changements d'informations
- **Suppression** - Administrateurs désactivés

Avec les informations :
- Administrateur responsable
- Type d'action
- Ancien et nouveau valeurs
- Adresse IP
- Horodatage

## API Endpoints

### Authentification
- `POST /api/authentification/connexion` - Connexion

### Administrateurs
- `GET /api/administrateurs` - Liste tous les administrateurs
- `GET /api/administrateurs/:id` - Récupère un administrateur
- `POST /api/administrateurs` - Crée un nouvel administrateur
- `PUT /api/administrateurs/:id` - Met à jour un administrateur
- `DELETE /api/administrateurs/:id` - Désactive un administrateur

### Journal d'audit
- `GET /api/journal-audit/mon-activite` - Activité de l'utilisateur
- `GET /api/journal-audit` - Tous les journaux (Super admin seulement)

## 🗂️ Accès par le web

1. **Via navigateur local** : `http://localhost:5173`
2. **Via Apache (XAMPP)** : Placer le dossier frontend compilé dans `htdocs`

## 🏗️ Build pour production

```bash
# Frontend
cd frontend
npm run build

# Les fichiers compilés se trouvent dans `dist/`
```

## 🐛 Dépannage

### Erreur de connexion BD
```bash
# Vérifier que MySQL est actif dans XAMPP
# Vérifier les paramètres de connexion dans server.js
```

### Port 8082 déjà utilisé
```bash
# Changer le port dans backend/server.js ligne 8
# Mettre à jour aussi l'URL API dans frontend/services/api.ts
```

### Erreur Tailwind CSS
```bash
cd frontend
npm install
npm run dev
```

## 👥 Utilisateurs de test

Après exécution de DATABASE_SETUP.sql:

```
Identifiant: admin1
Mot de passe: (celui que vous définissez après hashage)
Rôle: Super administrateur
```

## 📝 Licence

© 2026 Ministère de la Santé Publique - République Démocratique du Congo

## 💡 Notes de développement

- Les mots de passe sont hachés avec bcrypt (10 rounds) côté backend
- Les identifiants, emails et identités nationales sont UNIQUES
- Les administrateurs ne sont jamais vraiment supprimés (soft delete)
- Le JWT expire après 24h d'inactivité
- Tous les changements sont enregistrés dans le journal d'audit

---

**Version:** 2.0.0  
**Date:** 2026-04-22  
**État:** Production Ready

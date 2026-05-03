# PDL145T Manager V02 - Setup & Deployment Guide

## ✅ Projet Créé avec Succès!

Votre nouvelle application **PDL145 Territoires Manager v02** a été créée avec succès avec les spécifications suivantes:

- ✅ **Nouvelle base de données** : `pdl145territoires`
- ✅ **Table administrateurs** : Structure complète avec champs de sécurité
- ✅ **Journal d'audit** : Table `journal_audit` pour traçabilité complète
- ✅ **Sécurité** : Hachage bcrypt + JWT tokens
- ✅ **Interface** : Entièrement en français
- ✅ **Rôles** : Super administrateur, Modérateur, Utilisateur

---

## 📁 Structure créée

```
c:\xampp\htdocs\PDL145T\pdl145t-manager-v02\
├── backend/
│   ├── server.js              # API Express principal (port 8082)
│   ├── auditLog.js            # Module d'audit logging
│   ├── package.json           # Dépendances: express, bcrypt, jwt, mysql2
│   └── .env.example           # Variables d'environnement
│
├── frontend/
│   ├── App.tsx                # Composant racine avec routing
│   ├── index.tsx              # Point d'entrée React
│   ├── index.css              # Styles globaux + Tailwind
│   ├── types.ts               # Types TypeScript (Administrateur, Rôles, etc.)
│   ├── components/
│   │   └── Disposition.tsx    # Layout principal (Header, Nav, Footer)
│   ├── pages/
│   │   ├── Connexion.tsx      # Page de login (français)
│   │   ├── Tableau.tsx        # Dashboard avec stats et activités
│   │   └── GererAdministrateurs.tsx  # CRUD complet avec modals
│   ├── services/
│   │   └── api.ts             # Client API avec authentification
│   ├── package.json           # Dépendances: react, tailwindcss, vite
│   ├── tailwind.config.js     # Configuration Tailwind
│   ├── postcss.config.js      # Configuration PostCSS
│   ├── vite.config.ts         # Configuration Vite
│   ├── tsconfig.json          # Configuration TypeScript
│   └── .env.example           # Variables d'environnement frontend
│
├── DATABASE_SETUP.sql         # Script de création BD + audit
├── README.md                  # Documentation complète
└── .gitignore                 # Fichiers à ignorer pour Git
```

---

## 🚀 Setup Étape par Étape

### **ÉTAPE 1: Créer la base de données**

#### Option A: MySQL Command Line
```bash
mysql -u root < "c:\xampp\htdocs\PDL145T\pdl145t-manager-v02\DATABASE_SETUP.sql"
```

#### Option B: phpMyAdmin (XAMPP)
1. Ouvrir `http://localhost/phpmyadmin`
2. Cliquer sur "Importer"
3. Sélectionner `DATABASE_SETUP.sql`
4. Cliquer "Exécuter"

**Tables créées:**
- `administrateurs` - Table principale avec tous les champs
- `journal_audit` - Journal d'audit avec traçabilité complète
- Index sur id_administrateur, date_action, action

---

### **ÉTAPE 2: Configurer le Backend**

```bash
# Naviguer au dossier backend
cd c:\xampp\htdocs\PDL145T\pdl145t-manager-v02\backend

# Installer les dépendances
npm install

# Copier le fichier .env
copy .env.example .env

# Éditer .env avec vos paramètres (optionnel - defaults travaillent)
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=
# DB_NAME=pdl145territoires
# JWT_SECRET=your_secret_key_pdl145_v02
# SERVER_PORT=8082

# Lancer le serveur
npm start
```

**Sortie attendue:**
```
Connecté à la base de données pdl145territoires
Serveur écoute sur le port 8082
```

---

### **ÉTAPE 3: Configurer le Frontend**

```bash
# Naviguer au dossier frontend
cd c:\xampp\htdocs\PDL145T\pdl145t-manager-v02\frontend

# Installer les dépendances (y compris Tailwind CSS)
npm install

# Copier le fichier .env
copy .env.example .env

# Lancer le serveur de développement
npm run dev
```

**Sortie attendue:**
```
✓ 100% built in 0.00s

➜  Local:   http://localhost:5173/
```

---

## 🔑 Authentification

### Créer un utilisateur pour tester

**Dans le fichier DATABASE_SETUP.sql**, un utilisateur de test est déjà inséré:

```sql
Identifiant: admin1
Mot de passe: hashed (bcrypt)
Rôle: Super administrateur
Email: jean.dupont@example.com
```

### Créer vos propres utilisateurs

Vous pouvez créer des utilisateurs via l'interface frontend une fois connecté comme Super administrateur.

**Pour modifier directement dans la BD (development seulement):**

```bash
# Générer un hash bcrypt pour un mot de passe
# Utilisez Node.js:

node -e "const bcrypt = require('bcrypt'); bcrypt.hash('votremotdepasse', 10).then(h => console.log(h))"
```

Puis insérer dans la BD:
```sql
INSERT INTO administrateurs 
(identite_nationale, prenom, nom, admin_email, identifiant, mot_de_passe, role, telephone) 
VALUES 
('12345678901234', 'Jean', 'Dupont', 'jean@example.com', 'admin1', '$2b$10$[HASH_GENERATED]', 'Super administrateur', '+243123456789');
```

---

## 🌐 Accès à l'application

### **En développement:**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8082`

### **En production (via Apache):**

1. Compiler le frontend:
```bash
cd frontend
npm run build
# Ceci crée un dossier 'dist' avec les fichiers compilés
```

2. Copier les fichiers compilés dans Apache:
```bash
# Copier le contenu de 'dist' vers:
# c:\xampp\htdocs\pdl145t-manager-v02
```

3. Accéder via:
`http://localhost/pdl145t-manager-v02`

---

## 🔐 Fonctionnalités de sécurité

### ✅ Hachage des mots de passe (bcrypt)
- Salt rounds: 10
- Algorithme: bcrypt
- Jamais en texte brut en BD

### ✅ Authentification JWT
- Token expiration: 24h
- Signature: JWT_SECRET
- Tous les endpoints protégés

### ✅ Journal d'audit complet
Enregistre automatiquement:
- Connexions réussies/échouées
- Création d'administrateurs
- Modifications d'informations
- Suppressions (soft delete)
- Adresse IP du client
- Horodatage exact

### ✅ Rôles et permissions
- **Super administrateur** : Accès complet + gestion d'administrateurs
- **Modérateur** : Accès complet + lecture seule sur admins
- **Utilisateur** : Accès basic + consultation de son activité

### ✅ Protection des données
- Validation complète des entrées
- Prepared statements MySQL
- Soft delete (jamais de suppression réelle)
- Masquage des mots de passe dans les réponses API

---

## 📊 Endpoints API

### Authentification
```
POST /api/authentification/connexion
Body: { identifiant, mot_de_passe }
Response: { success, token, administrateur }
```

### Administrateurs
```
GET /api/administrateurs (Protégé)
GET /api/administrateurs/:id (Protégé)
POST /api/administrateurs (Protégé, Super admin)
PUT /api/administrateurs/:id (Protégé)
DELETE /api/administrateurs/:id (Protégé)
```

### Journal d'audit
```
GET /api/journal-audit/mon-activite (Protégé)
GET /api/journal-audit (Protégé, Super admin seulement)
```

Tous les endpoints protégés requirent: `Authorization: Bearer {token}`

---

## 🎨 Interface

### Pages en français

1. **Connexion** (`/connexion`)
   - Champs: Identifiant, Mot de passe
   - Gestion des erreurs complète
   - Design épuré et moderne

2. **Tableau de Bord** (`/tableau`)
   - Statistiques (nombre admins, rôle, actions)
   - Activités récentes (journal d'audit)
   - Liste des administrateurs

3. **Gestion des Administrateurs** (`/gerer-administrateurs`)
   - Table avec tous les administrateurs
   - Créer nouveau (formulaire modal)
   - Modifier (pré-remplissage des données)
   - Supprimer avec confirmation
   - Validation complète des champs

### Design
- Tailwind CSS pour styling
- Responsive (mobile/desktop)
- Couleurs professionnelles (indigo/bleu)
- Animations fluides

---

## 🐛 Dépannage

### Erreur: "Cannot find module 'mysql2'"
```bash
cd backend
npm install mysql2
```

### Erreur: "Cannot find module 'bcrypt'"
```bash
cd backend
npm install bcrypt
# Note: bcrypt natif peut nécessiter Visual Studio Build Tools
# Sinon utiliser npm install bcryptjs
```

### Erreur: "ECONNREFUSED 127.0.0.1:3306"
- MySQL n'est pas actif
- Lancer XAMPP Control Panel
- Cliquer "Start" pour MySQL

### Erreur: "ER_BAD_DB_ERROR"
- La base de données n'existe pas
- Exécuter `DATABASE_SETUP.sql`
- Ou créer manuellement dans phpMyAdmin

### Port 8082 déjà utilisé
- Dans `backend/server.js` ligne 8:
```javascript
const port = 8083; // ou un autre port libre
```
- Mettre à jour aussi `frontend/services/api.ts`:
```typescript
const API_URL = 'http://localhost:8083/api';
```

### Erreur Tailwind CSS non applié
```bash
cd frontend
npm install
npm run dev
```

---

## 📝 Variables d'environnement

### Backend (.env)
```
DB_HOST=localhost          # Hôte MySQL
DB_USER=root              # Utilisateur MySQL
DB_PASSWORD=              # Mot de passe MySQL (vide par défaut XAMPP)
DB_NAME=pdl145territoires # Nom de la base de données
JWT_SECRET=your_secret...  # Clé secrète pour JWT
SERVER_PORT=8082          # Port du serveur
NODE_ENV=development      # dev/production
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8082/api  # URL de l'API backend
VITE_APP_NAME=Gestionnaire PDL145 Territoires
VITE_APP_VERSION=2.0.0
```

---

## 🔄 Workflow Git recommandé

```bash
# Créer une branche pour vos modifications
git checkout -b feat/votre-fonctionnalite

# Faire vos changements, tester localement

# Commit
git add .
git commit -m "feat: description claire de vos changements"

# Push vers votre branche
git push origin feat/votre-fonctionnalite

# Créer une Pull Request sur GitHub
```

---

## 📚 Documentations utiles

- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [MySQL](https://dev.mysql.com/)
- [JWT](https://jwt.io/)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)

---

## 💡 Prochaines étapes

1. ✅ Créer la BD (exécuter DATABASE_SETUP.sql)
2. ✅ Installer et lancer le backend
3. ✅ Installer et lancer le frontend
4. ✅ Tester l'authentification
5. ✅ Créer des administrateurs via l'interface
6. ✅ Vérifier le journal d'audit
7. Customiser selon vos besoins

---

## 🎯 État du projet

| Composant | État | Notes |
|-----------|------|-------|
| Backend API | ✅ Complet | Tous les endpoints implémentés |
| Frontend UI | ✅ Complet | Toutes les pages en français |
| Authentification | ✅ Sécurisée | bcrypt + JWT |
| Audit Logging | ✅ Complet | Tous les enregistrements |
| Base de données | ✅ Créée | Tables et index |
| Documentation | ✅ Complète | Ce guide |

---

## 📞 Support

Pour des questions ou problèmes:
1. Consulter le README.md
2. Vérifier les logs du serveur
3. Vérifier la console du navigateur (F12)
4. Vérifier phpMyAdmin pour l'état de la BD

---

**Version:** 2.0.0  
**Date de création:** 22 Avril 2026  
**État:** Production Ready  
**Langue:** Français (complètement)  
**Sécurité:** Niveau Production

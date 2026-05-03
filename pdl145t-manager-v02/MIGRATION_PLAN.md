# PDL145 Territoires - Migration & French Localization Plan

## Overview
This document outlines the step-by-step process to create a French-language version of the PDL145T Manager app using a new database `pdl145territoires` and the `administrateurs` table.

---

## Phase 1: Database Setup

### Step 1.1: Create Database
```sql
CREATE DATABASE IF NOT EXISTS pdl145territoires CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pdl145territoires;
```

### Step 1.2: Create Administrateurs Table
```sql
CREATE TABLE `administrateurs` (
  `id` int(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `identite_nationale` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL UNIQUE,
  `prenom` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nom` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `post_nom` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `admin_email` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL UNIQUE,
  `identifiant` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL UNIQUE,
  `mot_de_passe` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `adresse` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telephone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_creation` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `date_modification` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### Step 1.3: Insert Sample Data (Optional)
```sql
INSERT INTO administrateurs (identite_nationale, prenom, nom, admin_email, identifiant, mot_de_passe, role, telephone) 
VALUES 
('12345678901234', 'Jean', 'Dupont', 'jean.dupont@example.com', 'admin1', 'hashed_password_1', 'Administrateur', '+243123456789'),
('98765432109876', 'Marie', 'Martin', 'marie.martin@example.com', 'admin2', 'hashed_password_2', 'Modérateur', '+243987654321');
```

---

## Phase 2: Backend Updates

### Step 2.1: Update Database Connection
**File: `backend/server.js`**
- Change database name from current to `pdl145territoires`
- Update connection parameters if needed
- Test connection with new database

### Step 2.2: Update or Create API Endpoints
Create/update the following endpoints:

#### Authentication
- `POST /api/auth/login` 
  - Body: `{ identifiant, mot_de_passe }`
  - Returns: `{ token, administrateur }`

#### Administrateurs Management
- `GET /api/administrateurs` - List all admins
- `GET /api/administrateurs/:id` - Get single admin
- `POST /api/administrateurs` - Create new admin
  - Body: All fields from `administrateurs` table
  - Hash password before storing
- `PUT /api/administrateurs/:id` - Update admin
- `DELETE /api/administrateurs/:id` - Delete admin

### Step 2.3: Add Security Features
- Implement password hashing (bcrypt)
- Add JWT token authentication
- Add input validation for all endpoints
- Add role-based access control (RBAC)

### Step 2.4: Update package.json (Backend)
Ensure these dependencies are present:
```json
{
  "dependencies": {
    "express": "^4.18.0",
    "mysql2": "^3.0.0",
    "bcrypt": "^5.1.0",
    "jsonwebtoken": "^9.0.0",
    "cors": "^2.8.5",
    "dotenv": "^16.0.0"
  }
}
```

---

## Phase 3: Frontend Updates

### Step 3.1: Create French Language File
**File: `frontend/locales/fr.json`**
```json
{
  "app": {
    "title": "Gestionnaire PDL145 Territoires",
    "logout": "Déconnexion"
  },
  "auth": {
    "login": "Connexion",
    "identifier": "Identifiant",
    "password": "Mot de passe",
    "signin": "Se connecter",
    "forgotPassword": "Mot de passe oublié?"
  },
  "dashboard": {
    "welcome": "Bienvenue",
    "totalAdmins": "Nombre d'administrateurs",
    "lastLogin": "Dernière connexion"
  },
  "admin": {
    "title": "Gestion des Administrateurs",
    "add": "Ajouter Administrateur",
    "edit": "Modifier Administrateur",
    "delete": "Supprimer Administrateur",
    "confirmDelete": "Êtes-vous sûr de vouloir supprimer cet administrateur?",
    "fields": {
      "nationalId": "Identité Nationale",
      "firstName": "Prénom",
      "lastName": "Nom",
      "postName": "Post-nom",
      "email": "Email",
      "identifier": "Identifiant",
      "password": "Mot de passe",
      "role": "Rôle",
      "address": "Adresse",
      "phone": "Téléphone"
    },
    "roles": {
      "admin": "Administrateur",
      "moderator": "Modérateur",
      "user": "Utilisateur"
    }
  },
  "messages": {
    "success": "Opération réussie",
    "error": "Une erreur s'est produite",
    "loading": "Chargement...",
    "noData": "Aucune donnée disponible"
  }
}
```

### Step 3.2: Update Components - French Translation

#### `components/Layout.tsx`
- Translate header labels
- Update navigation menu items
- Translate footer content

#### `pages/Login.tsx`
- Update form labels: "Identifiant", "Mot de passe"
- Update button text: "Se connecter"
- Update error messages in French
- Update validation messages in French

#### `pages/Dashboard.tsx`
- Translate page title
- Update welcome message
- Translate statistics labels
- Update card titles and descriptions

#### `pages/ManageAdmins.tsx` (formerly ManageUsers)
- Rename component to `ManageAdministrateurs.tsx` (optional)
- Translate table headers:
  - "Identité Nationale" → National ID
  - "Prénom" → First Name
  - "Nom" → Last Name
  - "Email" → Email
  - "Rôle" → Role
  - "Actions" → Actions
- Update action buttons: "Modifier", "Supprimer"
- Update form labels with French field names
- Update modal titles
- Translate validation/success messages

#### `pages/ManageUsers.tsx`
- Determine if this page is still needed
- If needed, translate all content
- If not needed, consider removing or repurposing

### Step 3.3: Update Services
**File: `frontend/services/api.ts`** (create new or update `mockApi.ts`)
```typescript
interface Administrateur {
  id?: number;
  identite_nationale: string;
  prenom: string;
  nom: string;
  post_nom?: string;
  admin_email?: string;
  identifiant: string;
  mot_de_passe: string;
  role: string;
  adresse?: string;
  telephone?: string;
}

// API Methods
export const administrateursApi = {
  getAll: async () => { /* ... */ },
  getById: async (id: number) => { /* ... */ },
  create: async (data: Administrateur) => { /* ... */ },
  update: async (id: number, data: Administrateur) => { /* ... */ },
  delete: async (id: number) => { /* ... */ }
};
```

### Step 3.4: Update Types
**File: `frontend/types.ts`**
```typescript
export interface Administrateur {
  id: number;
  identite_nationale: string;
  prenom: string;
  nom: string;
  post_nom?: string;
  admin_email?: string;
  identifiant: string;
  mot_de_passe?: string; // Don't store/pass unencrypted
  role: string;
  adresse?: string;
  telephone?: string;
}

export interface LoginRequest {
  identifiant: string;
  mot_de_passe: string;
}

export interface LoginResponse {
  token: string;
  administrateur: Administrateur;
}
```

### Step 3.5: Update App Routes
**File: `frontend/App.tsx`**
- Update route paths (optional)
- Update component imports with new French names
- Update page titles/metadata

### Step 3.6: Add i18n Library (Optional)
If you want proper internationalization support:
```bash
npm install i18next react-i18next i18next-browser-languagedetector
```
Then:
- Configure i18n in `frontend/i18n.ts`
- Import locales
- Wrap App with I18nextProvider

---

## Phase 4: Testing

### Step 4.1: Backend Testing
- [ ] Test database connection with new `pdl145territoires` database
- [ ] Test all API endpoints with Postman/Insomnia
- [ ] Test password hashing and JWT tokens
- [ ] Test input validation
- [ ] Test error handling

### Step 4.2: Frontend Testing
- [ ] Test login page in French
- [ ] Test admin management CRUD operations
- [ ] Test French translations display correctly
- [ ] Test form validation messages in French
- [ ] Test responsive design
- [ ] Test localStorage/session management

### Step 4.3: Integration Testing
- [ ] Test end-to-end login flow
- [ ] Test creating new administrator
- [ ] Test updating administrator info
- [ ] Test deleting administrator
- [ ] Test token persistence and expiration

---

## Phase 5: Deployment

### Step 5.1: Environment Configuration
Create `.env` file in backend:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=pdl145territoires
JWT_SECRET=your_secret_key_here
PORT=5000
```

### Step 5.2: Frontend Environment
Create `.env` file in frontend:
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Gestionnaire PDL145 Territoires
```

### Step 5.3: Build & Deploy
- [ ] Build frontend: `npm run build`
- [ ] Test built version
- [ ] Deploy to production server

---

## Summary of File Changes

| File/Folder | Action | Details |
|-------------|--------|---------|
| Backend | Update `server.js` | Change database to `pdl145territoires` |
| Backend | Update routes | Create/update API endpoints for `administrateurs` |
| Frontend | Create `locales/fr.json` | French language file |
| Frontend | Update `pages/Login.tsx` | French translation, update field names |
| Frontend | Update `pages/Dashboard.tsx` | French translation |
| Frontend | Rename/Update `pages/ManageUsers.tsx` | → `pages/ManageAdministrateurs.tsx` with French content |
| Frontend | Delete `pages/ManageAdmins.tsx` | No longer needed if using ManageAdministrateurs |
| Frontend | Update `services/api.ts` | New API service for administrateurs endpoints |
| Frontend | Update `types.ts` | New Administrateur interface matching DB schema |
| Frontend | Update `App.tsx` | Update routes and imports |
| Root | Create `.env` files | Configuration for backend and frontend |

---

## Notes & Considerations

1. **Password Security**: Implement bcrypt hashing in backend before storing passwords
2. **Email Validation**: Add regex validation for `admin_email` field
3. **National ID Format**: Consider adding validation for `identite_nationale` format
4. **Role-Based Access**: Implement RBAC if multiple user types need different permissions
5. **Audit Logging**: Consider adding date_creation and date_modification timestamps
6. **Error Handling**: Add comprehensive error messages in French
7. **Loading States**: Add loading indicators for async operations
8. **Confirmation Dialogs**: Add French confirmation dialogs for delete operations

---

## Timeline Estimate

- **Database Setup**: 15 minutes
- **Backend Updates**: 1-2 hours
- **Frontend Updates**: 2-3 hours
- **Testing**: 1-2 hours
- **Total**: 4-7 hours

---

## Git Workflow

Follow this workflow for version control:
```bash
# Create feature branch
git checkout -b feat/french-localization

# Make changes and commit
git add .
git commit -m "feat: French localization and database migration to pdl145territoires"

# Push to origin
git push origin feat/french-localization

# Create pull request on GitHub
```

---

## Questions to Address Before Implementation

1. Should the old app remain as-is, or will it be replaced?
2. Do you need to migrate existing user data? If so, provide migration script.
3. Should we use a frontend i18n library or hardcode French strings?
4. What roles should be available? (admin, moderator, user, etc.)
5. Do you need email notifications for admin actions?
6. Should passwords be hashed with bcrypt? (Recommended: YES)
7. Do you need audit logs for admin actions?


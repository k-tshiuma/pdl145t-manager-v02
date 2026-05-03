// Rôles d'administrateur en français
export enum RoleAdministrateur {
  SUPER_ADMIN = 'Super administrateur',
  MODERATEUR = 'Moderateur',
  UTILISATEUR = 'Utilisateur'
}

export interface EtatAuthentification {
  utilisateur: Administrateur | null;
  estAuthentifie: boolean;
  role: RoleAdministrateur | null;
  token: string | null;
}

export interface Administrateur {
  id: number;
  identite_nationale: string;
  prenom: string;
  nom: string;
  post_nom?: string;
  admin_email?: string;
  identifiant: string;
  role: RoleAdministrateur;
  adresse?: string;
  telephone?: string;
  date_creation?: string;
  actif?: boolean;
}

export interface RequeteConnexion {
  identifiant: string;
  mot_de_passe: string;
}

export interface ReponseConnexion {
  success: boolean;
  message: string;
  token: string;
  administrateur: Administrateur;
}

export interface JournalAudit {
  id: number;
  id_administrateur: number;
  action: string;
  description: string;
  ancien_valeur?: any;
  nouveau_valeur?: any;
  adresse_ip: string;
  date_action: string;
}

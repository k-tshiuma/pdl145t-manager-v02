import { Administrateur, RequeteConnexion, ReponseConnexion } from '../types';

const API_URL = 'http://localhost:8082/api';

// Helper function to get token from localStorage
const obtenirToken = () => {
  const auth = localStorage.getItem('pdl_auth_v02');
  if (!auth) return null;
  try {
    const parsed = JSON.parse(auth);
    return parsed.token;
  } catch {
    return null;
  }
};

// Helper function to get auth headers
const obtenirHeadersAuth = () => {
  const token = obtenirToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// ===== AUTHENTIFICATION =====

export const authentificationApi = {
  connexion: async (donnees: RequeteConnexion): Promise<ReponseConnexion> => {
    const response = await fetch(`${API_URL}/authentification/connexion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donnees)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erreur || 'Erreur de connexion');
    }

    return data;
  },

  obtenirUtilisateur: () => {
    const auth = localStorage.getItem('pdl_auth_v02');
    return auth ? JSON.parse(auth) : null;
  },

  deconnexion: () => {
    localStorage.removeItem('pdl_auth_v02');
  }
};

// ===== ADMINISTRATEURS =====

export const administrateursApi = {
  obtenirTous: async (): Promise<Administrateur[]> => {
    const response = await fetch(`${API_URL}/administrateurs`, {
      method: 'GET',
      headers: obtenirHeadersAuth()
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des administrateurs');
    }

    return response.json();
  },

  obtenirParId: async (id: number): Promise<Administrateur> => {
    const response = await fetch(`${API_URL}/administrateurs/${id}`, {
      method: 'GET',
      headers: obtenirHeadersAuth()
    });

    if (!response.ok) {
      throw new Error('Administrateur non trouvé');
    }

    return response.json();
  },

  creer: async (donnees: Partial<Administrateur>): Promise<{ success: boolean; message: string; id: number }> => {
    const response = await fetch(`${API_URL}/administrateurs`, {
      method: 'POST',
      headers: obtenirHeadersAuth(),
      body: JSON.stringify(donnees)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erreur || 'Erreur lors de la création');
    }

    return data;
  },

  metAJour: async (id: number, donnees: Partial<Administrateur>): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_URL}/administrateurs/${id}`, {
      method: 'PUT',
      headers: obtenirHeadersAuth(),
      body: JSON.stringify(donnees)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erreur || 'Erreur lors de la mise à jour');
    }

    return data;
  },

  supprimer: async (id: number): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_URL}/administrateurs/${id}`, {
      method: 'DELETE',
      headers: obtenirHeadersAuth()
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erreur || 'Erreur lors de la suppression');
    }

    return data;
  }
};

// ===== JOURNAL D'AUDIT =====

export const journalAuditApi = {
  obtenirMonActivite: async () => {
    const response = await fetch(`${API_URL}/journal-audit/mon-activite`, {
      method: 'GET',
      headers: obtenirHeadersAuth()
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération du journal');
    }

    return response.json();
  },

  obtenirTous: async () => {
    const response = await fetch(`${API_URL}/journal-audit`, {
      method: 'GET',
      headers: obtenirHeadersAuth()
    });

    if (!response.ok) {
      throw new Error('Accès non autorisé ou erreur serveur');
    }

    return response.json();
  }
};

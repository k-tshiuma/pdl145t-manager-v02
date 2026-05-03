import React, { useState, useContext } from 'react';
import { ContexteAuthentification } from '../App';
import { RoleAdministrateur } from '../types';
import { authentificationApi } from '../services/api';

const Connexion: React.FC = () => {
  const { connecter } = useContext(ContexteAuthentification);
  const [identifiant, setIdentifiant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const traiterSoumission = async (e: React.FormEvent) => {
    e.preventDefault();
    setErreur('');
    setChargement(true);

    try {
      const reponse = await authentificationApi.connexion({
        identifiant: identifiant.trim(),
        mot_de_passe: motDePasse.trim()
      });

      if (reponse.success) {
        // Déterminer le rôle
        let role: RoleAdministrateur;
        switch (reponse.administrateur.role) {
          case RoleAdministrateur.SUPER_ADMIN:
            role = RoleAdministrateur.SUPER_ADMIN;
            break;
          case RoleAdministrateur.MODERATEUR:
            role = RoleAdministrateur.MODERATEUR;
            break;
          case RoleAdministrateur.UTILISATEUR:
            role = RoleAdministrateur.UTILISATEUR;
            break;
          default:
            role = RoleAdministrateur.UTILISATEUR;
        }

        connecter(reponse.administrateur, role, reponse.token);
      }
    } catch (err: any) {
      setErreur(err.message || 'Erreur d\'authentification');
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-900 p-6 relative overflow-hidden">
      {/* Éléments de fond décoratifs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-800 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full translate-x-1/2 translate-y-1/2 opacity-20 blur-3xl"></div>

      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden relative z-10">
        <div className="p-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-2xl mb-4">
              <span className="text-indigo-600 text-3xl font-bold">P</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">PDL-145T</h1>
            <p className="text-gray-500 text-sm mt-1">Système de Gestion des Territoires</p>
          </div>

          <form onSubmit={traiterSoumission} className="space-y-6">
            {erreur && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 flex items-center gap-2">
                <span className="font-bold">Erreur:</span> {erreur}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Identifiant</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                value={identifiant}
                onChange={(e) => setIdentifiant(e.target.value)}
                placeholder="Entrez votre identifiant"
                disabled={chargement}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
              <input
                type="password"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                placeholder="••••••••"
                disabled={chargement}
              />
            </div>

            <button
              type="submit"
              disabled={chargement}
              className={`w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-lg shadow-indigo-100 transition-all ${
                chargement ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {chargement ? 'Authentification en cours...' : 'Se Connecter'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Ministère de la Santé Publique - RDC
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connexion;

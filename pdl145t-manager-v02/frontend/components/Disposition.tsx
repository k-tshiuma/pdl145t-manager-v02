import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ContexteAuthentification } from '../App';
import { RoleAdministrateur } from '../types';

const Disposition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const { etat, deconnecter } = useContext(ContexteAuthentification);

  const gererDeconnexion = () => {
    deconnecter();
    navigate('/connexion');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">PDL</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Gestionnaire PDL145 Territoires</h1>
                <p className="text-xs text-gray-500">Version 2.0</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {etat.utilisateur?.prenom} {etat.utilisateur?.nom}
                </p>
                <p className="text-xs text-gray-500">{etat.role}</p>
              </div>
              <button
                onClick={gererDeconnexion}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Barre de navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => navigate('/tableau')}
              className="px-4 py-4 border-b-2 border-indigo-600 text-indigo-600 font-medium text-sm hover:text-indigo-700"
            >
              Tableau de Bord
            </button>

            {etat.role === RoleAdministrateur.SUPER_ADMIN && (
              <button
                onClick={() => navigate('/gerer-administrateurs')}
                className="px-4 py-4 border-b-2 border-transparent text-gray-700 font-medium text-sm hover:text-gray-900 hover:border-gray-300"
              >
                Gérer les Administrateurs
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Pied de page */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Ministère de la Santé Publique - République Démocratique du Congo
        </div>
      </footer>
    </div>
  );
};

export default Disposition;

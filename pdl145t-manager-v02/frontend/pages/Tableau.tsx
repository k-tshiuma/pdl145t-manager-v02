import React, { useState, useEffect, useContext } from 'react';
import { ContexteAuthentification } from '../App';
import { administrateursApi, journalAuditApi } from '../services/api';
import { Administrateur, JournalAudit } from '../types';

const Tableau: React.FC = () => {
  const { etat } = useContext(ContexteAuthentification);
  const [administrateurs, setAdministrateurs] = useState<Administrateur[]>([]);
  const [journaux, setJournaux] = useState<JournalAudit[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    chargerDonnees();
  }, []);

  const chargerDonnees = async () => {
    setChargement(true);
    setErreur('');

    try {
      // Charger les administrateurs
      const admins = await administrateursApi.obtenirTous();
      setAdministrateurs(admins);

      // Charger les journaux d'audit
      try {
        const logs = await journalAuditApi.obtenirMonActivite();
        setJournaux(logs);
      } catch (e) {
        console.log('Impossible de charger les journaux');
      }
    } catch (err: any) {
      setErreur(err.message || 'Erreur lors du chargement des données');
    } finally {
      setChargement(false);
    }
  };

  if (chargement) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {erreur && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          {erreur}
        </div>
      )}

      {/* En-tête du tableau de bord */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          Bienvenue, {etat.utilisateur?.prenom}!
        </h2>
        <p className="text-gray-600 mt-2">
          Voici un aperçu de votre système de gestion
        </p>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Nombre d'administrateurs</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{administrateurs.length}</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <span className="text-indigo-600 font-bold">👤</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Votre rôle</p>
              <p className="text-lg font-bold text-gray-900 mt-2">{etat.role}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold">🔐</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Actions enregistrées</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{journaux.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-bold">📊</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tableau des dernières activités */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Activités récentes</h3>
        </div>

        {journaux.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {journaux.slice(0, 10).map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{log.description}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(log.date_action).toLocaleString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-8 text-center text-gray-500">
            <p>Aucune activité enregistrée</p>
          </div>
        )}
      </div>

      {/* Liste des administrateurs */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Administrateurs du système</h3>
        </div>

        {administrateurs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Prénom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Nom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Rôle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {administrateurs.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{admin.prenom}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{admin.nom}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{admin.admin_email}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {admin.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-8 text-center text-gray-500">
            <p>Aucun administrateur enregistré</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tableau;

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
    <div className="space-y-[24px]">
      {erreur && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          {erreur}
        </div>
      )}

      {/* Welcome Section */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-[36px] font-bold tracking-tight text-primary leading-tight">
            Bienvenue, {etat.utilisateur?.prenom} {etat.utilisateur?.nom}
          </h2>
          <p className="text-[18px] text-on-surface-variant mt-2">
            Voici le résumé de l'activité du programme PDL145 pour votre région.
          </p>
        </div>
        <div className="flex gap-[16px]">
          <button className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-semibold text-[14px] rounded-lg flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            <span className="material-symbols-outlined text-sm" data-icon="file_download">file_download</span>
            Exporter les données
          </button>
          <button className="px-4 py-2 bg-primary text-on-primary font-semibold text-[14px] rounded-lg flex items-center gap-2 shadow-sm hover:opacity-90 transition-all">
            <span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span>
            Rapport mensuel
          </button>
        </div>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
        {/* Total Administrators */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-[#e6fcf8] text-teal-700 rounded-lg">
              <span className="material-symbols-outlined" data-icon="admin_panel_settings">admin_panel_settings</span>
            </div>
            <span className="text-secondary text-sm font-bold flex items-center">
              <span className="material-symbols-outlined text-xs mr-1" data-icon="trending_up">trending_up</span>
              +12%
            </span>
          </div>
          <div className="mt-6">
            <p className="text-[12px] font-medium text-outline uppercase tracking-wider">Administrateurs Totaux</p>
            <h3 className="text-[30px] font-bold text-primary mt-1">{administrateurs.length}</h3>
          </div>
        </div>

        {/* User Role */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-secondary-container text-on-secondary-container rounded-lg">
              <span className="material-symbols-outlined" data-icon="person_search">person_search</span>
            </div>
            <span className="text-slate-400 text-sm font-medium">Global</span>
          </div>
          <div className="mt-6">
            <p className="text-[12px] font-medium text-outline uppercase tracking-wider">Rôle Utilisateur Actif</p>
            <h3 className="text-[30px] font-bold text-primary mt-1">{etat.role}</h3>
          </div>
        </div>

        {/* Actions Registered */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary-container text-white rounded-lg">
              <span className="material-symbols-outlined" data-icon="history_edu">history_edu</span>
            </div>
            <span className="text-error text-sm font-bold flex items-center">
              <span className="material-symbols-outlined text-xs mr-1" data-icon="trending_down">trending_down</span>
              -2%
            </span>
          </div>
          <div className="mt-6">
            <p className="text-[12px] font-medium text-outline uppercase tracking-wider">Actions Enregistrées</p>
            <h3 className="text-[30px] font-bold text-primary mt-1">{journaux.length}</h3>
          </div>
        </div>
      </div>

      {/* Lower Section: Tables & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
        {/* Table Section (2/3 width) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h4 className="font-semibold text-[14px] text-primary">Logs d'activité récents</h4>
            <button className="text-teal-600 text-[12px] font-medium hover:underline">Voir tout</button>
          </div>
          
          <div className="overflow-x-auto">
            {journaux.length > 0 ? (
              <table className="w-full text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-[12px] font-medium text-outline uppercase tracking-wider">Action</th>
                    <th className="px-6 py-3 text-[12px] font-medium text-outline uppercase tracking-wider">Utilisateur</th>
                    <th className="px-6 py-3 text-[12px] font-medium text-outline uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-[12px] font-medium text-outline uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {journaux.slice(0, 5).map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-[14px] text-primary">{log.action}</td>
                      <td className="px-6 py-4 text-[14px] text-on-surface-variant">
                        {etat.utilisateur?.prenom} {etat.utilisateur?.nom}
                      </td>
                      <td className="px-6 py-4 text-[14px] text-on-surface-variant truncate max-w-[200px]" title={log.description}>
                        {log.description}
                      </td>
                      <td className="px-6 py-4 text-[14px] text-on-surface-variant">
                        {new Date(log.date_action).toLocaleString('fr-FR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="px-6 py-8 text-center text-gray-500">
                <p>Aucune activité enregistrée</p>
              </div>
            )}
          </div>
        </div>

        {/* Statistics Progress Section (1/3 width) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="mb-6">
            <h4 className="font-semibold text-[14px] text-primary">Statistiques du mois</h4>
            <p className="text-[14px] text-outline">Objectifs de déploiement territoriale</p>
          </div>
          <div className="space-y-6">
            {/* Progress Item 1 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[14px] text-primary">Infrastructures de base</span>
                <span className="text-[12px] font-medium text-secondary">75%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-secondary h-full rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            {/* Progress Item 2 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[14px] text-primary">Éducation & Santé</span>
                <span className="text-[12px] font-medium text-secondary">42%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-secondary h-full rounded-full" style={{ width: '42%' }}></div>
              </div>
            </div>
            {/* Progress Item 3 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[14px] text-primary">Énergie & Eau</span>
                <span className="text-[12px] font-medium text-secondary">91%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-secondary h-full rounded-full" style={{ width: '91%' }}></div>
              </div>
            </div>
            {/* Progress Item 4 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[14px] text-primary">Routes de desserte</span>
                <span className="text-[12px] font-medium text-secondary">28%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-secondary h-full rounded-full" style={{ width: '28%' }}></div>
              </div>
            </div>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-100">
            <div className="bg-slate-50 p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-teal-600" data-icon="info" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                <p className="text-[12px] text-on-surface-variant leading-tight">
                  La performance globale a augmenté de <strong>4.2 points</strong> par rapport au trimestre dernier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Map Preview (Visual Anchor) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-64 relative">
        <div className="absolute inset-0 bg-slate-200">
          <img 
            className="w-full h-full object-cover opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8oIDNTsM7ICcz5zJmNyxoLk586eDqx1PTR5bqdeDNTK9W1tpLg3DT1-sObLQYXm7RdIHWAiJoq1cLEbnGO6QolokxCfgxzpLHtyj3CliIE5SiJZ8d8jqbJMn3vRKj-YFL4Igxpge9kvBDeUTc18KknuCr5E0fHretKw325r864GdeQvnt2qeJAF95Bjb0CkVts0kVUAky8M5hZzYGr98TcWoMxtbx7hPxlTaLabYyXNLU-ZQtgzGd_qBv2nFH2-MYGov5WF9Kpn5d" 
            alt="Carte des territoires" 
          />
        </div>
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-lg shadow-lg border border-slate-200 max-w-xs">
          <h5 className="font-semibold text-[14px] text-primary">Couverture Territoriale</h5>
          <p className="text-xs text-on-surface-variant mt-1">Aperçu en temps réel des déploiements actifs sur 145 territoires.</p>
          <div className="mt-4 flex gap-2">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
              <span className="text-[10px] font-bold text-slate-700 uppercase">Actif</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-slate-300 rounded-full"></span>
              <span className="text-[10px] font-bold text-slate-700 uppercase">En attente</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-6">
          <button className="bg-teal-600 text-white px-6 py-2 rounded-full font-medium text-[12px] shadow-xl hover:scale-105 transition-transform flex items-center gap-2">
            <span className="material-symbols-outlined text-sm" data-icon="map">map</span>
            Ouvrir la carte interactive
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tableau;

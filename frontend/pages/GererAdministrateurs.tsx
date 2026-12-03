import React, { useState, useEffect } from 'react';
import { administrateursApi } from '../services/api';
import { Administrateur, RoleAdministrateur } from '../types';

const GererAdministrateurs: React.FC = () => {
  const [administrateurs, setAdministrateurs] = useState<Administrateur[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [modificationId, setModificationId] = useState<number | null>(null);
  const [afficherConfirmation, setAfficherConfirmation] = useState(false);
  const [idASupprimer, setIdASupprimer] = useState<number | null>(null);

  const [formDonnees, setFormDonnees] = useState({
    identite_nationale: '',
    prenom: '',
    nom: '',
    post_nom: '',
    admin_email: '',
    identifiant: '',
    mot_de_passe: '',
    role: RoleAdministrateur.UTILISATEUR,
    adresse: '',
    telephone: ''
  });

  useEffect(() => {
    chargerAdministrateurs();
  }, []);

  const chargerAdministrateurs = async () => {
    setChargement(true);
    setErreur('');

    try {
      const admins = await administrateursApi.obtenirTous();
      setAdministrateurs(admins);
    } catch (err: any) {
      setErreur(err.message || 'Erreur lors du chargement');
    } finally {
      setChargement(false);
    }
  };

  const reinitialiserFormulaire = () => {
    setFormDonnees({
      identite_nationale: '',
      prenom: '',
      nom: '',
      post_nom: '',
      admin_email: '',
      identifiant: '',
      mot_de_passe: '',
      role: RoleAdministrateur.UTILISATEUR,
      adresse: '',
      telephone: ''
    });
    setModificationId(null);
    setAfficherFormulaire(false);
  };

  const chargerPourModification = (admin: Administrateur) => {
    setFormDonnees({
      identite_nationale: admin.identite_nationale,
      prenom: admin.prenom,
      nom: admin.nom,
      post_nom: admin.post_nom || '',
      admin_email: admin.admin_email || '',
      identifiant: admin.identifiant,
      mot_de_passe: '', // Le mot de passe ne doit pas être rempli lors de l'édition
      role: admin.role,
      adresse: admin.adresse || '',
      telephone: admin.telephone || ''
    });
    setModificationId(admin.id);
    setAfficherFormulaire(true);
  };

  const traiterSoumission = async (e: React.FormEvent) => {
    e.preventDefault();
    setErreur('');
    setSucces('');

    try {
      if (modificationId) {
        // Mise à jour
        const donnees = { ...formDonnees };
        if (!donnees.mot_de_passe) {
          delete (donnees as any).mot_de_passe;
        }
        await administrateursApi.metAJour(modificationId, donnees);
        setSucces('Administrateur mis à jour avec succès');
      } else {
        // Création
        if (!formDonnees.mot_de_passe) {
          setErreur('Le mot de passe est requis pour la création');
          return;
        }
        await administrateursApi.creer(formDonnees);
        setSucces('Administrateur créé avec succès');
      }

      await chargerAdministrateurs();
      reinitialiserFormulaire();

      // Masquer le message de succès après 3 secondes
      setTimeout(() => setSucces(''), 3000);
    } catch (err: any) {
      setErreur(err.message || 'Erreur lors de l\'opération');
    }
  };

  const confirmerSuppression = (id: number) => {
    setIdASupprimer(id);
    setAfficherConfirmation(true);
  };

  const traiterSuppression = async () => {
    if (idASupprimer === null) return;

    setErreur('');
    setSucces('');

    try {
      await administrateursApi.supprimer(idASupprimer);
      setSucces('Administrateur supprimé avec succès');
      await chargerAdministrateurs();
      setAfficherConfirmation(false);
      setIdASupprimer(null);

      setTimeout(() => setSucces(''), 3000);
    } catch (err: any) {
      setErreur(err.message || 'Erreur lors de la suppression');
    }
  };

  if (chargement) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des administrateurs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Gestion des Administrateurs</h2>
          <p className="text-gray-600 mt-1">Gérez tous les administrateurs du système</p>
        </div>
        <button
          onClick={() => {
            reinitialiserFormulaire();
            setAfficherFormulaire(true);
          }}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          + Ajouter Administrateur
        </button>
      </div>

      {/* Messages */}
      {erreur && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          {erreur}
        </div>
      )}
      {succes && (
        <div className="bg-green-50 text-green-600 p-4 rounded-lg border border-green-200">
          ✓ {succes}
        </div>
      )}

      {/* Formulaire modal */}
      {afficherFormulaire && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900">
                {modificationId ? 'Modifier l\'administrateur' : 'Ajouter un nouvel administrateur'}
              </h3>
              <button
                onClick={() => reinitialiserFormulaire()}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={traiterSoumission} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Identité Nationale *
                  </label>
                  <input
                    type="text"
                    required
                    value={formDonnees.identite_nationale}
                    onChange={(e) => setFormDonnees({ ...formDonnees, identite_nationale: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: 12345678901234"
                    disabled={!!modificationId}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Identifiant *
                  </label>
                  <input
                    type="text"
                    required
                    value={formDonnees.identifiant}
                    onChange={(e) => setFormDonnees({ ...formDonnees, identifiant: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: admin1"
                    disabled={!!modificationId}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formDonnees.prenom}
                    onChange={(e) => setFormDonnees({ ...formDonnees, prenom: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: Jean"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formDonnees.nom}
                    onChange={(e) => setFormDonnees({ ...formDonnees, nom: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: Dupont"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Post-nom
                  </label>
                  <input
                    type="text"
                    value={formDonnees.post_nom}
                    onChange={(e) => setFormDonnees({ ...formDonnees, post_nom: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: Marie"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formDonnees.admin_email}
                    onChange={(e) => setFormDonnees({ ...formDonnees, admin_email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: jean@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={formDonnees.telephone}
                    onChange={(e) => setFormDonnees({ ...formDonnees, telephone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: +243123456789"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rôle *
                  </label>
                  <select
                    required
                    value={formDonnees.role}
                    onChange={(e) => setFormDonnees({ ...formDonnees, role: e.target.value as RoleAdministrateur })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value={RoleAdministrateur.SUPER_ADMIN}>Super administrateur</option>
                    <option value={RoleAdministrateur.MODERATEUR}>Moderateur</option>
                    <option value={RoleAdministrateur.UTILISATEUR}>Utilisateur</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={formDonnees.adresse}
                    onChange={(e) => setFormDonnees({ ...formDonnees, adresse: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Ex: Kinshasa, RDC"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe {modificationId ? '(laisser vide pour ne pas changer)' : '*'}
                  </label>
                  <input
                    type="password"
                    required={!modificationId}
                    value={formDonnees.mot_de_passe}
                    onChange={(e) => setFormDonnees({ ...formDonnees, mot_de_passe: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => reinitialiserFormulaire()}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {modificationId ? 'Mettre à jour' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dialogue de confirmation de suppression */}
      {afficherConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Confirmer la suppression
            </h3>
            <p className="text-gray-600 mb-6">
              Êtes-vous sûr de vouloir supprimer cet administrateur? Cette action ne peut pas être annulée.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setAfficherConfirmation(false);
                  setIdASupprimer(null);
                }}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={traiterSuppression}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tableau des administrateurs */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Liste des administrateurs ({administrateurs.length})
          </h3>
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {administrateurs.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{admin.prenom}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{admin.nom}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{admin.admin_email || '-'}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {admin.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <button
                        onClick={() => chargerPourModification(admin)}
                        className="px-3 py-1 text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => confirmerSuppression(admin.id)}
                        className="px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        Supprimer
                      </button>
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

export default GererAdministrateurs;

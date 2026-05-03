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
    <div className="bg-background min-h-screen flex flex-col relative overflow-hidden">
        {/* Background Decor Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
            <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-secondary-container blur-[120px]"></div>
            <div className="absolute -bottom-[10%] -right-[5%] w-[40%] h-[40%] rounded-full bg-primary-fixed blur-[120px]"></div>
        </div>

        <main className="z-10 w-full flex-1 flex flex-col items-center justify-center px-4 py-12">
            {/* Login Card */}
            <div className="w-full max-w-md bg-white border border-outline-variant shadow-lg rounded-[16px] overflow-hidden">
                <div className="px-8 pt-10 pb-8 flex flex-col gap-6">
                    
                    {/* Brand Header */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-[#0f172a] text-white w-10 h-10 rounded-[8px] flex items-center justify-center shadow-sm">
                                <span className="material-symbols-outlined text-[22px]">domain</span>
                            </div>
                            <h1 className="text-[28px] font-bold text-on-surface tracking-tight">PDL-145T</h1>
                        </div>
                        <h2 className="text-[20px] font-semibold text-slate-800">Portail de Gestion</h2>
                        <p className="text-[14px] text-slate-500">Gérez vos territoires avec efficacité</p>
                    </div>

                    {/* Login Form */}
                    <form className="flex flex-col gap-5 mt-2" onSubmit={traiterSoumission}>
                        {erreur && (
                          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 flex items-center gap-2">
                            <span className="font-bold">Erreur:</span> {erreur}
                          </div>
                        )}

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="identifiant" className="text-[14px] font-semibold text-slate-800">Identifiant</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600">
                                    <span className="material-symbols-outlined text-[20px]">person</span>
                                </div>
                                <input type="text" id="identifiant" name="identifiant" placeholder="votre@email.fr" 
                                    required
                                    disabled={chargement}
                                    value={identifiant}
                                    onChange={(e) => setIdentifiant(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-[8px] focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-[15px] text-slate-800 placeholder-slate-400" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <div className="flex justify-between items-center">
                                <label htmlFor="password" className="text-[14px] font-semibold text-slate-800">Mot de passe</label>
                                <a href="#" className="text-[13px] font-medium text-teal-700 hover:underline">Oublié ?</a>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input type="password" id="password" name="password" placeholder="••••••••" 
                                    required
                                    disabled={chargement}
                                    value={motDePasse}
                                    onChange={(e) => setMotDePasse(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-[8px] focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-[15px] text-slate-800 placeholder-slate-400" />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                            <input type="checkbox" id="remember" className="w-4 h-4 text-teal-600 border-slate-300 rounded focus:ring-teal-600" />
                            <label htmlFor="remember" className="text-[14px] text-slate-600">Se souvenir de moi</label>
                        </div>

                        <button 
                            type="submit" 
                            disabled={chargement}
                            className={`w-full mt-2 bg-[#0f172a] text-white font-semibold text-[15px] py-3 rounded-[8px] hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm ${chargement ? 'opacity-70 cursor-not-allowed' : ''}`}>
                            {chargement ? 'Authentification...' : 'Se Connecter'}
                            {!chargement && <span className="material-symbols-outlined text-[20px]">login</span>}
                        </button>
                    </form>

                    {/* Help Link */}
                    <div className="pt-5 mt-2 border-t border-slate-100 flex flex-col items-center">
                        <p className="text-[14px] text-slate-600 mb-1">
                            Besoin d'aide pour accéder au système ?
                        </p>
                        <a href="#" className="text-[14px] font-semibold text-teal-700 flex items-center gap-1.5 hover:text-teal-800 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">support_agent</span>
                            Aide & Support
                        </a>
                    </div>

                </div>
            </div>

            {/* Featured Abstract Image (Subtle Detail) */}
            <div className="mt-8 max-w-[768px] w-full hidden md:block">
                <div className="rounded-[12px] bg-white border border-slate-200 shadow-sm flex items-stretch h-[120px] overflow-hidden group cursor-default">
                    <div className="flex flex-col justify-center flex-1 pl-6 pr-4 py-4">
                        <span className="text-[11px] font-bold text-teal-700 uppercase tracking-widest mb-1">Actualité</span>
                        <span className="text-[20px] font-bold text-slate-900 leading-tight">Optimisation des Territoires 2024</span>
                        <span className="text-[14px] text-slate-500 mt-1">Découvrez les nouveaux indicateurs de performance régionale.</span>
                    </div>
                    <div className="w-[280px] h-full relative flex-shrink-0">
                        <img className="absolute inset-0 w-full h-full object-cover object-left opacity-90 group-hover:opacity-100 transition-opacity" 
                             src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeyX5bpoBIfGIXK49EtmSeuJ27pPXwEmnzOjPu-72KvekK1Q1Er2wMb52qfmGtg4SfmwT0CTEjx6XGE4s1CHtbKHiP_IMnlsAOJEGvEHHRToUlxYRJVnq6FND7VVQpJSoY0twtiISQZRz4SYHXQgkV8NOuH7qQN4CGk6S62wwKuUmSbYe5tdufrKgAAE6bdT3M6QM7j35a-TbXx0NpxuWIglN6prmPVaKNkQiOliCdy7vywE_SQDbW5lppz3oxqTeUHPpbchWHWCOT" 
                             alt="Dashboard Preview" />
                    </div>
                </div>
            </div>
        </main>

        {/* Footer */}
        <footer className="w-full py-5 px-8 border-t border-slate-200 bg-[#f8fafc] z-10 mt-auto">
            <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-col items-center md:items-start text-slate-500 text-[13px]">
                    <p>© 2024 République Française — Tous droits réservés</p>
                    <p className="text-[11px] mt-0.5">Version 2.4.0-Stable</p>
                </div>
                
                <nav className="flex flex-wrap justify-center gap-6">
                    <a href="#" className="text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors">Mentions Légales</a>
                    <a href="#" className="text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors">RGPD</a>
                    <a href="#" className="text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors">Politique de Confidentialité</a>
                    <a href="#" className="text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">help_outline</span>
                        Aide
                    </a>
                </nav>
                
                <div className="flex items-center">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_ebF_WPeEbJjTZumnXnlHeoD5xD0WyPuZ_rMthzyZs8_Qr9sGyRohW5IrREFeEscZIAtQf_Y0jvt9qqhq5tx_m1g-m5NcWZ-glj00hyHuHbTy3Vq3tSVdo_0bwpb93I2b040tz0_RzS9zPu0LX7yRJqkait9MpKken3gMa-4WxKyPfV5qrJAgjRWz_uRpoXCBG5GKhRhpDnXfIlP0fjVY3PjKYVPMhW-NEYraYkzveFMkx--2zhOF6bXdLuwayaZNi66pJ_utW2M1" 
                         alt="Profile" 
                         className="w-8 h-8 rounded-full border border-slate-300 object-cover shadow-sm" />
                </div>
            </div>
        </footer>
    </div>
  );
};

export default Connexion;

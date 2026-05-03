import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ContexteAuthentification } from '../App';
import { RoleAdministrateur } from '../types';

const Disposition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const { etat, deconnecter } = useContext(ContexteAuthentification);

  const gererDeconnexion = (e: React.MouseEvent) => {
    e.preventDefault();
    deconnecter();
    navigate('/connexion');
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-screen w-64 z-50 bg-[#0F172A] border-r border-slate-800 shadow-xl flex flex-col py-6">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-teal-600 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white" data-icon="account_balance">account_balance</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-widest leading-none">PDL145</h1>
              <p className="text-xs text-slate-400 font-sans tracking-tight">Territoires Manager</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1">
          <a onClick={() => navigate('/tableau')} className="flex items-center gap-3 px-6 py-3 bg-teal-600/10 text-teal-400 border-r-4 border-teal-400 font-semibold transition-transform cursor-pointer hover:bg-teal-600/20">
            <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
            <span className="font-sans text-sm tracking-tight">Tableau de bord</span>
          </a>
          {etat.role === RoleAdministrateur.SUPER_ADMIN && (
            <a onClick={() => navigate('/gerer-administrateurs')} className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all cursor-pointer">
              <span className="material-symbols-outlined" data-icon="group">group</span>
              <span className="font-sans text-sm tracking-tight">Administrateurs</span>
            </a>
          )}
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all cursor-pointer">
            <span className="material-symbols-outlined" data-icon="location_on">location_on</span>
            <span className="font-sans text-sm tracking-tight">Territoires</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all cursor-pointer">
            <span className="material-symbols-outlined" data-icon="assignment">assignment</span>
            <span className="font-sans text-sm tracking-tight">Projets</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all cursor-pointer">
            <span className="material-symbols-outlined" data-icon="assessment">assessment</span>
            <span className="font-sans text-sm tracking-tight">Rapports</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all cursor-pointer">
            <span className="material-symbols-outlined" data-icon="map">map</span>
            <span className="font-sans text-sm tracking-tight">Cartographie</span>
          </a>
        </nav>

        <div className="mt-auto flex flex-col gap-6">
          <div className="px-6">
            <button className="w-full py-3 px-4 bg-teal-600 text-white rounded-lg font-semibold text-[14px] flex items-center justify-center gap-2 hover:bg-teal-500 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
              Nouveau Projet
            </button>
          </div>
          <div className="border-t border-slate-800 pt-4 pb-4">
            <a href="#" className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all">
              <span className="material-symbols-outlined" data-icon="settings">settings</span>
              <span className="font-sans text-sm tracking-tight">Paramètres</span>
            </a>
            <a href="#" onClick={gererDeconnexion} className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all">
              <span className="material-symbols-outlined" data-icon="logout">logout</span>
              <span className="font-sans text-sm tracking-tight">Déconnexion</span>
            </a>
          </div>
        </div>
      </aside>

      {/* TopAppBar */}
      <header className="fixed top-0 right-0 h-16 bg-white border-b border-slate-200 shadow-sm flex justify-between items-center px-6 z-40 w-[calc(100%-16rem)]">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-full max-w-md">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" data-icon="search">search</span>
            <input 
              type="text" 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all" 
              placeholder="Rechercher un territoire, un projet..." 
            />
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <span className="material-symbols-outlined" data-icon="help">help</span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <span className="material-symbols-outlined" data-icon="settings">settings</span>
            </button>
          </div>
          
          <div className="h-8 w-[1px] bg-slate-200"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden lg:block">
              <p className="font-semibold text-[14px] text-slate-900 leading-none">
                {etat.utilisateur?.prenom} {etat.utilisateur?.nom}
              </p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{etat.role}</p>
            </div>
            <img 
              alt="Profil" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx4TEL47ko_9t1s9a-yR3hyZCAdyaiP7URfnH8vhDI09P7uv1UmmUR-nQ2Ek9YOl61fDyuAgANOfAF4lZGPh1BzhGh6UYazPpfLA-VTs0Ko0_tlCCdbbuDHgn20-fzCcGVxkFRcTxxPc8K3QUYtEeNshSQImceUiRLd7QKdKBnH3ZUesVYoEUu2EaT5b4NkYdFBiACddyAY-kjVr32ny0SmAbTDqBdYLbxEfVc6cNdE6K7vNbwSbwIyW2N1Y3svvHLmEyPWvazy0gn"
              className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm" 
            />
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="ml-64 pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Disposition;

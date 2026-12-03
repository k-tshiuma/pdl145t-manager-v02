import React, { useState, useEffect, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { EtatAuthentification, RoleAdministrateur } from './types';
import Connexion from './pages/Connexion';
import Tableau from './pages/Tableau';
import GererAdministrateurs from './pages/GererAdministrateurs';
import Disposition from './components/Disposition';
import { authentificationApi } from './services/api';

export const ContexteAuthentification = React.createContext<{
  etat: EtatAuthentification;
  connecter: (utilisateur: any, role: RoleAdministrateur, token: string) => void;
  deconnecter: () => void;
}>({
  etat: { utilisateur: null, estAuthentifie: false, role: null, token: null },
  connecter: () => {},
  deconnecter: () => {},
});

// Composant de route protégée
const RouteProtegee: React.FC<{ children: React.ReactNode; rolesAutorises?: RoleAdministrateur[] }> = ({ 
  children, 
  rolesAutorises 
}) => {
  const { etat } = useContext(ContexteAuthentification);

  if (!etat.estAuthentifie) {
    return <Navigate to="/connexion" replace />;
  }

  if (rolesAutorises && etat.role && !rolesAutorises.includes(etat.role)) {
    return <Navigate to="/tableau" replace />;
  }

  return <Disposition>{children}</Disposition>;
};

const App: React.FC = () => {
  const [etat, setEtat] = useState<EtatAuthentification>({
    utilisateur: null,
    estAuthentifie: false,
    role: null,
    token: null,
  });

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const auth = localStorage.getItem('pdl_auth_v02');
    if (auth) {
      try {
        const parsed = JSON.parse(auth);
        setEtat({
          utilisateur: parsed.utilisateur,
          estAuthentifie: true,
          role: parsed.role,
          token: parsed.token,
        });
      } catch (e) {
        localStorage.removeItem('pdl_auth_v02');
      }
    }
  }, []);

  const connecter = (utilisateur: any, role: RoleAdministrateur, token: string) => {
    const nouvelEtat = {
      utilisateur,
      role,
      estAuthentifie: true,
      token
    };
    setEtat(nouvelEtat);
    localStorage.setItem('pdl_auth_v02', JSON.stringify(nouvelEtat));
  };

  const deconnecter = () => {
    authentificationApi.deconnexion();
    setEtat({
      utilisateur: null,
      estAuthentifie: false,
      role: null,
      token: null,
    });
    localStorage.removeItem('pdl_auth_v02');
  };

  return (
    <ContexteAuthentification.Provider value={{ etat, connecter, deconnecter }}>
      <Router>
        <Routes>
          <Route 
            path="/connexion" 
            element={
              !etat.estAuthentifie ? 
              <Connexion /> : 
              <Navigate to="/tableau" />
            } 
          />

          <Route 
            path="/tableau" 
            element={
              <RouteProtegee>
                <Tableau />
              </RouteProtegee>
            } 
          />

          <Route 
            path="/gerer-administrateurs" 
            element={
              <RouteProtegee rolesAutorises={[RoleAdministrateur.SUPER_ADMIN]}>
                <GererAdministrateurs />
              </RouteProtegee>
            } 
          />

          <Route path="*" element={<Navigate to="/tableau" replace />} />
        </Routes>
      </Router>
    </ContexteAuthentification.Provider>
  );
};

export default App;

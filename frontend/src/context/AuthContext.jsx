import { useEffect, useState } from 'react';
import { getCurrentUser, login as apiLogin, logout as apiLogout } from '../api/authApi';
import { AuthContext } from './useAuth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    getCurrentUser(controller.signal)
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setUser(null);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const login = async (email, wachtwoord) => {
    await apiLogin(email, wachtwoord);
    const data = await getCurrentUser();
    setUser(data);
  };

  const logout = async () => {
    await apiLogout();
    setUser(null);
  };

  const canEdit = user?.rol === 'Editor' || user?.rol === 'Admin';

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, canEdit }}>
      {children}
    </AuthContext.Provider>
  );
}
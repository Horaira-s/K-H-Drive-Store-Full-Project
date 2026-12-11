
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import { api } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check the logged-in user when the application starts
  useEffect(() => {
    const token = localStorage.getItem('kh_token');

    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/me')
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        localStorage.removeItem('kh_token');
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Login
  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);

    localStorage.setItem('kh_token', data.token);
    setUser(data.user);

    return data.user;
  };

  // Register
  const register = async (values) => {
    const { data } = await api.post('/auth/register', values);

    localStorage.setItem('kh_token', data.token);
    setUser(data.user);

    return data.user;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('kh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export const useAuth = () => useContext(AuthContext);

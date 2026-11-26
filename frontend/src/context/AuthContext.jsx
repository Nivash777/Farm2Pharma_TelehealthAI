import { createContext, useContext, useEffect, useState } from 'react';
import client from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // 'patient' | 'doctor'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('f2p_user');
    const storedRole = localStorage.getItem('f2p_role');
    if (storedUser && storedRole) {
      setUser(JSON.parse(storedUser));
      setRole(storedRole);
    }
    setLoading(false);
  }, []);

  const login = async (endpoint, credentials, roleName) => {
    const { data } = await client.post(endpoint, credentials);
    localStorage.setItem('f2p_token', data.token);
    localStorage.setItem('f2p_user', JSON.stringify(data.user));
    localStorage.setItem('f2p_role', roleName);
    setUser(data.user);
    setRole(roleName);
    return data.user;
  };

  const register = async (endpoint, payload, roleName) => {
    const { data } = await client.post(endpoint, payload);
    localStorage.setItem('f2p_token', data.token);
    localStorage.setItem('f2p_user', JSON.stringify(data.user));
    localStorage.setItem('f2p_role', roleName);
    setUser(data.user);
    setRole(roleName);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('f2p_token');
    localStorage.removeItem('f2p_user');
    localStorage.removeItem('f2p_role');
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

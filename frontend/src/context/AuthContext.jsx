
import {
  createContext,
  useEffect,
  useState,
} from "react";

import authService from "../services/authService";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState(null);

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      try {
        const currentUser = await authService.getMe();

        if (active) {
          setUser(currentUser);
          setSessionError(null);
        }
      } catch (error) {
        if (active) {
          setUser(null);

          if (error.response?.status !== 401) {
            setSessionError(
              "Unable to verify your session. Please try again."
            );
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const currentUser = await authService.login(credentials);

    setUser(currentUser);
    setSessionError(null);

    return currentUser;
  };

  const register = async (data) => {
    const currentUser = await authService.register(data);

    setUser(currentUser);
    setSessionError(null);

    return currentUser;
  };

  const logout = async () => {
    await authService.logout();

    setUser(null);
    setSessionError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        sessionError,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

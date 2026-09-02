/* Booky — Modern Library Atelier contexts: lightweight UI state with backend-safe authentication boundaries. */
import { createContext, useContext, useMemo, useState } from "react";

// ! internal imports
import { authApi } from "../services/api/bookyApi";

const AuthContext = createContext(null);
const developmentTenant = {
  name: "Aster M.",
  username: "asterreads",
  role: "tenant_admin",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("booky_user");
    return saved
      ? JSON.parse(saved)
      : import.meta.env.DEV
        ? developmentTenant
        : null;
  });
  async function signIn(payload) {
    const result = await authApi.login(payload);
    localStorage.setItem("booky_user", JSON.stringify(result.user));
    localStorage.setItem("booky_token", result.token);
    setUser(result.user);
    return result.user;
  }
  async function register(payload) {
    const result = await authApi.register(payload);
    localStorage.setItem("booky_user", JSON.stringify(result.user));
    localStorage.setItem("booky_token", result.token);
    setUser(result.user);
    return result.user;
  }
  function signOut() {
    localStorage.removeItem("booky_user");
    localStorage.removeItem("booky_token");
    setUser(null);
  }
  return (
    <AuthContext.Provider
      value={useMemo(() => ({ user, signIn, register, signOut }), [user])}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    api
      .get("/auth/me", { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) setUser(data);
      })
      .catch((error) => {
        if (!controller.signal.aborted && error.response?.status !== 401)
          console.warn("Session check failed");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);
  async function signup(username, email, password) {
    const { data } = await api.post("/auth/signup", {
      username,
      email,
      password,
    });
    setUser(data);
  }
  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    setUser(data);
  }
  async function logout() {
    await api.post("/auth/logout");
    setUser(null);
  }
  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, signup, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  return useContext(AuthContext);
}

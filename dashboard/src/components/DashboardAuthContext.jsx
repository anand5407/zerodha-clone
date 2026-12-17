import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const DashboardAuthContext = createContext(null);
const LOGIN_URL =
  import.meta.env.VITE_LOGIN_URL ||
  "https://zerodha-clone-iota-woad.vercel.app/login";

export function DashboardAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    api
      .get("/me")
      .then(({ data }) => {
        if (active) {
          setUser(data.user);
          setStatus("ready");
        }
      })
      .catch((error) => {
        if (!active) return;
        if (error.response?.status === 401) {
          window.location.replace(LOGIN_URL);
          setStatus("redirecting");
          return;
        }
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const logout = async () => {
    try {
      await api.post("/logout");
    } finally {
      window.location.replace(LOGIN_URL);
    }
  };

  if (status === "loading") return <p>Checking your session...</p>;
  if (status === "redirecting") return <p>Redirecting to login...</p>;
  if (status === "error")
    return <p>Could not connect to your account. Refresh to try again.</p>;

  return (
    <DashboardAuthContext.Provider value={{ user, logout }}>
      {children}
    </DashboardAuthContext.Provider>
  );
}

export function useDashboardAuth() {
  const context = useContext(DashboardAuthContext);
  if (!context)
    throw new Error(
      "useDashboardAuth must be used inside DashboardAuthProvider",
    );
  return context;
}

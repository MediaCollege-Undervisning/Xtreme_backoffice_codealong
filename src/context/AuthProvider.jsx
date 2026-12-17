/* AuthProvider.jsx - holder styr på, hvem der er logget ind.

   Opgave:
   - Gem token og user i state OG i localStorage, så login overlever et reload.
   - Lav funktionerne login (POST /auth/signin) og logout.
   - Kun brugere med rollen "admin" må logge ind i backoffice.
   - Del token, user, login og logout via <AuthContext.Provider>.
   - Pak AuthProvider uden om jeres routing i main.jsx. */

import { useState } from "react";
import { apiFetch } from "../api/apiFetch";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user")),
  );

  const login = async (email, password) => {
    const data = await apiFetch("auth/signin", {
      method: "POST",
      body: { email, password },
    });

    if (data.user.role !== "admin") {
      throw new Error("Kun administratorer kan logge ind i backoffice.")
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  return (
    <AuthContext.Provider value={{ token, user, login }}>
      {children}
    </AuthContext.Provider>
  );
};

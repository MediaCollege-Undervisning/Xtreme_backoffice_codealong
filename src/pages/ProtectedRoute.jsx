/* ProtectedRoute - beskytter backoffice.

   Opgave:
   - Hent token fra useAuthContext.
   - Ingen token: send brugeren til /login. Ellers: vis siden. */

import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext";

export const ProtectedRoute = () => {
  const { token } = useAuthContext();

  if (!token) {
    return <Navigate to='/login' />;
  }

  return <Outlet />;
};

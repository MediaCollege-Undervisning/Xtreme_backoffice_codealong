/* useAuthContext.jsx - genvej til AuthContext.

   Opgave:
   - Lav en custom hook, der returnerer useContext(AuthContext),
     så komponenterne bare kan skrive: const { user, logout } = useAuthContext(); */

import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export const useAuthContext = () => useContext(AuthContext)
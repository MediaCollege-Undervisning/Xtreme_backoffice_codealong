import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Globale styles importeres ÉN gang her - så gælder de i hele appen.
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { routes } from "./Routes";
import { AuthProvider } from "./context/AuthProvider";

/* main.jsx - indgangen til hele appen.

   Opgave:
   - Erstat <h1> nedenfor med jeres routing (se Routes.jsx, opgave 2.1).
   - Pak <AuthProvider> uden om, når I når til login (opgave 4.2).
   - Importér "react-toastify/dist/ReactToastify.css", når I tager toasts i brug (opgave 5.7). */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  </StrictMode>,
);

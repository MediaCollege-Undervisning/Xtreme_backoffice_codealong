/* Her kan I samle jeres kald til API'et.

   Opgave:
   - Hent data fra API'et på den måde, I plejer.
   - Overvej: Kan I lave én fælles funktion, så I ikke skriver den samme fetch-kode
     på hver side? (adresse fra settings.jsx, JSON, fejlhåndtering)
   - Hvordan svarer Api'et? */

import { serverPath } from "../settings";

export const apiFetch = async (endpoint, { method = "GET", body } = {}) => {
  const isFormData = body instanceof FormData;
  const isJson = body && !isFormData;
  const headers = {};
  const token = localStorage.getItem("token");

  if (isJson) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${serverPath}/${endpoint}`, {
    method,
    headers,
    body: isJson ? JSON.stringify(body) : body,
  });

  const result = await response.json();

  if (!response.ok) {
    const error = new Error(
      result.message || `Fejl fra API'et (${response.status})`,
    );
    error.status = response.status;
    throw error;
  }
  return result.data;
}; 

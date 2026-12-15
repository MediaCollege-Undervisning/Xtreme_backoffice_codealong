/* Her kan I samle jeres kald til API'et.

   Opgave:
   - Hent data fra API'et på den måde, I plejer.
   - Overvej: Kan I lave én fælles funktion, så I ikke skriver den samme fetch-kode
     på hver side? (adresse fra settings.jsx, JSON, fejlhåndtering)
   - Hvordan svarer Api'et? */

import { serverPath } from "../settings";

export const apiFetch = async (endpoint, { method = "GET", body } = {}) => {
  const response = await fetch(`${serverPath}/${endpoint}`, { method, body });

  if (!response.ok) {
    throw new Error(`Fejl: ${response.status}`);
  }

  const result = await response.json();

  return result.data;
};

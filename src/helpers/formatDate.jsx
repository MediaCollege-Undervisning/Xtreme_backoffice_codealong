/* formatDate.jsx - lille hjælpefunktion.

   Opgave:
   - Lav datoen fra API'et ("2025-10-03T08:27:34.977Z") om til "03.10.2025".
   - Brug den i tabellerne (blogs, beskeder, brugere). */

export const formatDate = (isoDate) => {
  if (!isoDate) return "-";

  return new Date(isoDate).toLocaleDateString("da-DK", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

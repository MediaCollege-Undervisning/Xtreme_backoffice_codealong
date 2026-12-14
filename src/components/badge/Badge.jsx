/* Badge - lille "pille" med status eller rolle (fx "Admin", "Ulæst").

   Opgave:
   - Props: variant (farven: "orange", "green", "yellow", "grey") og children (teksten).
   - Grundklassen .badge + farveklassen: className={`${styles.badge} ${styles[variant]}`}

   Styling er klar i badge.module.css:
     import styles from "./badge.module.css";
   Klasser: badge, orange, green, yellow, grey */

import styles from "./badge.module.css";

export const Badge = ({ variant, children }) => {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
  );
};

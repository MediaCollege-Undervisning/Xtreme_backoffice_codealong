/* Button - genbrugelig knap fra Figma (Komponenter > Button).

   Opgave:
   - Props: children, variant, type og ...rest.
   - Start med primary og outline (opgave 2.5), og brug knappen på 404-siden med det samme.
     Tilføj de andre varianter, når en side skal bruge dem: small (Ret-knap, 3.9),
     smallDanger (Slet-knap, 4.10), danger (ConfirmModal, 5.6) og ghost, hvis Figma bruger den.
   - Grundklassen .button + en klasse for varianten:
     className={`${styles.button} ${styles[variant]}`}
   - Får knappen en "to"-prop, så vis et <Link> i stedet for en <button>.
     Den skal bruges på 404-siden (opgave 2.5).

   Styling er klar i button.module.css:
     import styles from "./button.module.css";
   Klasser: button, fullWidth, primary, outline, ghost, danger, small, smallDanger */

import { Link } from "react-router-dom";
import styles from "./button.module.css";

export const Button = ({ children, variant, to, ...rest }) => {
  const className = `${styles.button} ${styles[variant]}`;

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
};

/* Topbar - øverst på hver backoffice-side.

   Opgave:
   - Venstre: brødkrumme ud fra adressen (useLocation, opgave 2.4).
   - Højre: navnet på den indloggede bruger + "Log ud"-knap (useAuthContext, opgave 4.5).

   Styling er klar i topbar.module.css:
     import styles from "./topbar.module.css";
   Klasser: topbar, crumbs, user, avatar, userText
   Global klasse: muted (grå tekst). <span> inde i .crumbs og .userText styles automatisk. */

import { useLocation } from "react-router-dom";
import styles from "./topbar.module.css";

const pageNames = {
  blogs: "Blogs",
  messages: "Beskeder",
  reviews: "Udtalelser",
  users: "Brugere",
  // ret, opret osv
};

export const Topbar = () => {
  const { pathname } = useLocation();

  const crumbs = pathname
    .split("/")
    .filter((part) => pageNames[part]);

  return (
    <nav className={styles.topbar}>
      <p className={styles.crumbs}>
        Backoffice
        {crumbs.map((part) => (
          <span key={part}> / {pageNames[part]}</span>
        ))}
      </p>
    </nav>
  );
};

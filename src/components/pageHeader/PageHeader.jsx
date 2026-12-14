/* PageHeader - overskrift øverst på hver side.

   Opgave:
   - Props: title, subtitle og children (fx en "Opret"-knap til højre).
   - Ekstra: backTo/backText til et "Tilbage"-link på formularsider.
   - Opbygning:
       <header className={styles.header}>
         <div className={styles.titleGroup}>
           (Tilbage-link) + <h1>{title}</h1> + <p className={styles.subtitle}>{subtitle}</p>
         </div>
         {children}
       </header>

   Styling er klar i pageHeader.module.css:
     import styles from "./pageHeader.module.css";
   Klasser: header, titleGroup, back, subtitle
   <h1> inde i .header styles automatisk. */

import styles from "./pageHeader.module.css";

export const PageHeader = ({ title, subtitle, children }) => {
  return (
    <header className={styles.header}>
      <div className={styles.titleGroup}>
        <h1>{title}</h1>
        <h2 className={styles.subtitle}>{subtitle}</h2>
      </div>
      {children}
    </header>
  );
};

/* Oversigt - forsiden i backoffice.

   Opgave:
   - Hent blogs, beskeder, udtalelser og brugere fra API'et.
   - Vis tal: antal blogs, ulæste beskeder, udtalelser og brugere.
   - Vis de nyeste beskeder og blogindlæg.
   - Brug én loader med Promise.all (opgave 3.10).
   - Loading og Alert kommer i afsnit 5.

   Styling er klar i overview.module.css:
     import styles from "./overview.module.css";
   Klasser: stats, statCard, card, statIcon, statValue, statLink, columns, list
   Global klasse: muted (grå tekst). <h2> i .card og <li> i .list styles automatisk. */

import { useLoaderData } from "react-router-dom";

export const Overview = () => {
  const { blogs, messages } = useLoaderData();

  console.log(blogs)
  return <h1>Oversigt</h1>;
};

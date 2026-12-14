/* Udtalelser - samme opbygning som reviews (GET /reviews).

   Opgave:
   - Prøv selv: brug reviews.jsx som skabelon, men med reviews-data.

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */

import { useLoaderData } from "react-router-dom";
import styles from "../listPage.module.css";
import { PageHeader } from "../../components/pageHeader/PageHeader";
import { Button } from "../../components/button/Button";
import { DeleteIcon, EditIcon } from "../../components/icon/icons";
import { formatDate } from "../../helpers/formatDate";

export const Reviews = () => {
  const reviews = useLoaderData();

  return (
    <section>
      <PageHeader
        title='reviews'
        subtitle={"Opret, ret og slet reviewindlæg på hjemmesiden"}
      />
      <div className='table-card'>
        <div className={styles.toolbar}>
          <table className='table'>
            <thead>
              <tr>
                <th>Forfatter</th>
                <th>Udtalelse</th>
                <th>Oprettet</th>
                <th>
                  <span className='visually-hidden'>Handlinger</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review._id}>
                  <td>
                    <p className='title'>{review.author}</p>
                    <p className='muted clamp'>{review.content}</p>
                  </td>
                  <td>{formatDate(review.createdAt)}</td>
                  <td className='actions'>
                    <Button variant='small' to={`${review._id}/edit`}>
                      <EditIcon /> Ret
                    </Button>
                    <Button variant='smallDanger'>
                      <DeleteIcon /> Slet
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

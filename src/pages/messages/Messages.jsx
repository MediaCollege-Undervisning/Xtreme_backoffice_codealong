/* Beskeder - fra kontaktformularen på hjemmesiden.

   Opgave:
   - Hent beskeder fra API'et (GET /messages).
   - Faner/filter: Alle, Ulæste, Læste.
   - Marker som læst/ulæst: PUT /message med { id, status: !status }.
   - Slet (ConfirmModal kommer i opgave 5.6). Admin kan ikke oprette beskeder.
   - Kræver token, når API'et kører med USE_JWT=true (opgave 4.6).

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */

import { useLoaderData } from "react-router-dom";
import styles from "../listPage.module.css";
import { PageHeader } from "../../components/pageHeader/PageHeader";
import { Button } from "../../components/button/Button";
import { formatDate } from "../../helpers/formatDate";
import { DeleteIcon } from "../../components/icon/icons";
import { useState } from "react";

export const Messages = () => {
  const messages = useLoaderData();
  const [openId, setOpenId] = useState(null);

  const readMessage = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section>
      <PageHeader title={"Beskeder"} subtitle={"Læs og slet beskeder"} />
      <div className={styles.toolbar}>
        <div className='table-card'>
          <table className='table'>
            <thead>
              <tr>
                <th>Afsender</th>
                <th>Emne</th>
                <th>Oprettet</th>
                <th>
                  <span className='visually-hidden'>Handlinger</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message._id}>
                  <td>{message.name}</td>
                  <td>
                    {message.subject}
                    {openId === message._id && <p>{message.message}</p>}
                  </td>

                  <td>{formatDate(message.createdAt)}</td>
                  <td className='actions'>
                    <Button
                      variant='small'
                      onClick={() => readMessage(message._id)}>
                      Læs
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
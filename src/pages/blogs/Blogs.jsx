/* Blogs - liste over blogindlæg (se Figma: Blogs liste/indlæser/tom/fejl/slet).

   Opgave:
   - Hent blogs fra API'et (GET /blogs), som I plejer (opgave 3.1).
     Bagefter bygger I om, så en loader henter dem (opgave 3.4).
   - Loading, Alert, SearchField, EmptyState og ConfirmModal nedenfor bygger I i afsnit 5.
   - Vis Loading, mens de hentes, og en Alert med fejlen, hvis det fejler.
   - Vis dem i en tabel (globale klasser fra styles/table.css).
   - Søgefelt (SearchField + filter()).
   - EmptyState, når der ingen blogs er.
   - "Ret" linker til ret-siden. "Slet" åbner ConfirmModal (DELETE /blog/:id).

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

export const Blogs = () => {
  const blogs = useLoaderData();

  return (
    <section>
      <PageHeader
        title='Blogs'
        subtitle={"Opret, ret og slet blogindlæg på hjemmesiden"}
      />
      <Button to='new' variant='primary'>
        Opret
      </Button>
      <div className='table-card'>
        <div className={styles.toolbar}>
          <table className='table'>
            <thead>
              <tr>
                <th>Billede</th>
                <th>Titel</th>
                <th>Forfatter</th>
                <th>Oprettet</th>
                <th>
                  <span className='visually-hidden'>Handlinger</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr key={blog._id}>
                  <td>
                    <img src={blog.image} alt='' className='thumb' />
                  </td>
                  <td>
                    <p className='title'>{blog.title}</p>
                    <p className='muted clamp'>{blog.teaser}</p>
                  </td>
                  <td>{blog.author}</td>
                  <td>{formatDate(blog.createdAt)}</td>
                  <td className='actions'>
                    <Button variant='small' to={`${blog._id}/edit`}>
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

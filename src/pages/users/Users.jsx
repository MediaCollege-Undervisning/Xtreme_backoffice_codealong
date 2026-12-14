/* Brugere - liste med roller.

   Opgave:
   - Hent brugere fra API'et (GET /users).
   - Kræver token, når API'et kører med USE_JWT=true (opgave 4.6).
   - Vis rollen med Badge.
   - Ret/slet som på Blogs. Man må ikke kunne slette sig selv.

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
   import { DeleteIcon, EditIcon } from "../../components/icon/icons";
   import { Badge } from "../../components/badge/Badge";

   export const Users = () => {
     const users = useLoaderData();

     return (
       <section>
         <PageHeader
           title={"Brugere"}
           subtitle={"Opret, ret og slet brugere"}
         />
         <div className={styles.toolbar}>
           <div className='table-card'>
             <table className='table'>
               <thead>
                 <tr>
                   <th>Brugernavn</th>
                   <th>Rolle</th>
                   <th>Oprettet</th>
                   <th>
                     <span className='visually-hidden'>Handlinger</span>
                   </th>
                 </tr>
               </thead>
               <tbody>
                 {users.map((user) => (
                   <tr key={user._id}>
                     <td>{user.email}</td>
                     <td>
                       <Badge
                         variant={user.role === "admin" ? "green" : "grey"}>
                         {user.role}
                       </Badge>
                     </td>
                     <td>{formatDate(user.createdAt)}</td>
                     <td className='actions'>
                       <Button variant='small' to={`${user._id}/edit`}>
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

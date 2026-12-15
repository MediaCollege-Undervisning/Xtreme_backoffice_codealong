/* BlogForm - ÉN formular til både opret og ret blog.

   Opgave:
   - Ved ret: find id i adressen, og hent blogindlægget (GET /blog/:id).
   - Felter: titel, forfatter, tekst og billede (react-hook-form + yup).
   - Send som FormData (billedet under "image"): POST /blog ved opret, PUT /blog ved ret.
   - Byg Textarea og ImageInput, når I bygger denne formular (opgave 4.8).
   - Tilbage til listen, når den er gemt. Toast kommer i opgave 5.7.

   Styling er klar i formPage.module.css:
     import styles from "../formPage.module.css";
   Klasser: form, columns, card, narrow, buttons */
import { useForm } from "react-hook-form";
import styles from "../formPage.module.css";
import { Button } from "../../components/button/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { apiFetch } from "../../api/apiFetch";
import { useLoaderData, useNavigate } from "react-router-dom";

const schema = yup.object({
  title: yup.string().trim().required("Skriv en titel"),
  author: yup.string().trim().required("Angiv en forfatter"),
  teaser: yup.string().trim().required("Skriv en kort teaser"),
  content: yup.string().trim().required("Skriv selve indholdet"),
});
export const BlogForm = () => {
  const blog = useLoaderData();
  const isEdit = !!blog;
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: blog?.title ?? "",
      author: blog?.author ?? "",
      teaser: blog?.teaser ?? "",
      content: blog?.content ?? "",
    },
  });

  const onSubmit = async (data) => {
    console.log(data);

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("author", data.author);
    formData.append("teaser", data.teaser);
    formData.append("content", data.content);

    if (data.image?.[0]) {
      formData.append("image", data.image[0]);
    }

    try {
      if (isEdit) {
        formData.append("id", blog._id);
        await apiFetch("blog", { method: "PUT", body: formData });
      } else {
        await apiFetch("blog", { method: "POST", body: formData });
      }
      navigate("/backoffice/blogs");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section>
      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate>
        <label>Titel</label>
        <input aria-label='Titel' required {...register("title")} />
        {errors.title && <p>{errors.title.message}</p>}
        <label>Forfatter</label>
        <input aria-label='Forfatter' required {...register("author")} />
        <label>Teaser</label>
        <input aria-label='Teaser' required {...register("teaser")} />
        <label>Indhold</label>
        <textarea
          rows={10}
          aria-label='Indhold'
          required
          {...register("content")}
        />
        <label>Billede</label>
        <input type='file' {...register("image")} />
        <Button type='submit'>
          {isEdit ? "Redigér blog" : "Opret blogindlæg"}
        </Button>
      </form>
    </section>
  );
};

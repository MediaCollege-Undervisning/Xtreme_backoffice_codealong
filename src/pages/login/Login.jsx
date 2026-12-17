/* Login - siden uden sidebar (se Figma: "Login" x2).

   Opgave:
   - Formular med email og adgangskode (react-hook-form + yup).
   - Kald login fra useAuthContext. Ved succes: gå til /backoffice.
   - Vis fejl fra API'et (forkert login, eller brugeren er ikke admin). Først som tekst,
     i opgave 5.3 med Alert.
   - Byg FormField og Input, mens I bygger denne formular (opgave 4.1). Login kobles på i opgave 4.2.

   Styling er klar i login.module.css:
     import styles from "./login.module.css";
   Klasser: page, intro, logo, line, footer, formSide, card, back
   Global klasse: muted (grå tekst). <h1>/<p> i .intro og <h2> i .card styles automatisk. */

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { useAuthContext } from "../../context/useAuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const schema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Skriv en gyldig e-mail")
    .required("Skriv din e-mail"),
  password: yup.string().required("Skriv din adgangskode"),
});

export const Login = () => {
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoginError("");
    try {
      await login(data.email, data.password);
      navigate("/backoffice");
    } catch (error) {
      if (error.status === 401) {
        setLoginError("Forkert e-mail eller adgangskode.");
      } else {
        setLoginError(error.message);
      }
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor='email'> Email</label>
      <input
        id='email'
        type='email'
        autoComplete='email'
        {...register("email")}
      />
      {errors.email && <p>{errors.email.message}</p>}
      <label htmlFor='password'>Password</label>
      <input
        id='password'
        type='password'
        autoComplete='current-password'
        {...register("password")}
      />
      {errors.password && <p>{errors.password.message}</p>}
      <button type='submit'>Log ind</button>
      {loginError && <p>{loginError}</p>}
    </form>
  );
};

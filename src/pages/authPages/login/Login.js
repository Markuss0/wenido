import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";

import LoginForm from "./components/LoginForm";
import { login } from "../../../redux/actions/authActions";
import { phone_number_or_email_reg } from "../regexes";
import useReactRouter from "use-react-router";



const Login = () => {
  const values = { phone_number_or_email: "", password: "" };
  const dispatch = useDispatch();
  const countrycode = useSelector(state =>state.lang.countrycode);
  useEffect(()=>{},[countrycode])

  const validationSchema = Yup.object({
    phone_number_or_email: Yup.string()
        .matches(phone_number_or_email_reg, countrycode === "EN"?"Invalid phone number or email":"Ungültige Telefonnummer oder E-Mail")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld"),
    password: Yup.string()
        .min(8, countrycode === "EN"?"Must be at least 8 characters long":"Muss mindestens 8 Zeichen lang sein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld")
  });
  const handleSubmit = (
    { phone_number_or_email, password },
    { setErrors, resetForm }
  ) => {
    const user = {
      phone_number_or_email,
      password
    };
    dispatch(login(user, setErrors, resetForm));
  };


  return (
        <Formik
            initialValues={values}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
          {props => <LoginForm {...props} />}
        </Formik>
  );
};

export default Login;

import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";

import RegisterForm from "./components/RegisterForm";
import { register } from "../../../redux/actions/authActions";
import { email_reg } from "../regexes";



const Register = () => {
  const values = {
    email: "",
    password: "",
    first_name: "",
    last_name: ""
  };
  const dispatch = useDispatch();
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])

  const validationSchema = Yup.object({
    first_name: Yup.string().required(countrycode === "EN"?"Required field":"Pflichtfeld"),
    last_name: Yup.string().required(countrycode === "EN"?"Required field":"Pflichtfeld"),
    email: Yup.string()
        .matches(email_reg, countrycode === "EN"?"Invalid email address":"Ungültige E-Mail-Adresse").required(countrycode === "EN"?"Required field":"Pflichtfeld"),

    password: Yup.string()
        .min(8, countrycode === "EN"?"Must be at least 8 characters long":"Muss mindestens 8 Zeichen lang sein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld")
  });
  const handleSubmit = (
    { first_name, last_name, email, password },
    { setErrors, resetForm }
  ) => {
    const user = {
      first_name,
      last_name,
      email,
      password
    };
    dispatch(register(user, setErrors, resetForm)).then(() => {
      console.log("now sending erification mail")
    })
  };

  return (
    <Formik
      initialValues={values}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {props => <RegisterForm {...props} />}
    </Formik>
  );
};

export default Register;

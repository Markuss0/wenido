import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import { Formik } from "formik";
import useReactRouter from "use-react-router";
import * as Yup from "yup";

import ChangePasswordForm from "./components/ChangePasswordForm";
import { changePassword } from "../../../redux/actions/authActions";



const ChangePassword = () => {

  const values = { old_password: "", new_password: "", new_password2: "" };
  const dispatch = useDispatch();
  const { history } = useReactRouter();
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])
  const validationSchema = Yup.object({
    old_password: Yup.string()
        .min(8, countrycode === "EN"?"Must be at least 8 characters long":"Muss mindestens 8 Zeichen lang sein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld"),
    new_password: Yup.string()
        .min(8, countrycode === "EN"?"Must be at least 8 characters long":"Muss mindestens 8 Zeichen lang sein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld"),
    new_password2: Yup.string()
        .oneOf([Yup.ref("new_password"), null], countrycode === "EN"?"Does not match":"Stimmt nicht überein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld")
  });
  const handleSubmit = (
    { old_password, new_password },
    { setErrors, resetForm }
  ) => {
    const data = {
      old_password,
      new_password: new_password
    };
    dispatch(changePassword(data, setErrors, resetForm, history));
  };

  return (
    <Formik
      initialValues={values}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {props => <ChangePasswordForm {...props} />}
    </Formik>
  );
};

export default ChangePassword;

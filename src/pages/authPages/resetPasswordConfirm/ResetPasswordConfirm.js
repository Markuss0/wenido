import React, { useEffect } from "react";
import axios from "axios";
import {useDispatch, useSelector} from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";

import ResetPasswordConfirmForm from "./components/ResetPasswordConfirmForm";
import { resetPasswordConfirm } from "../../../redux/actions/authActions";



const ResetPassword = ({ match, history }) => {
  const values = { new_password: "", new_password2: "" };
  const { token } = match.params;
  const dispatch = useDispatch();
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])
  const validationSchema = Yup.object({
    new_password: Yup.string()
        .min(8, countrycode === "EN"?"Must be at least 8 characters long":"Muss mindestens 8 Zeichen lang sein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld"),
    new_password2: Yup.string()
        .oneOf([Yup.ref("new_password"), null], countrycode === "EN"?"Does not match":"Stimmt nicht überein")
        .required(countrycode === "EN"?"Required field":"Pflichtfeld")
  });
  const validateToken = () => {
    axios
      .post("/api/auth/reset-password/verify_token/", { token })
      .then(() => {
        history.push("/login");
      })
      .catch(() => {
      });
  };

  useEffect(() => {
    validateToken();
  });

  const handleSubmit = ({ new_password }, { setErrors }) => {
    validateToken();
    dispatch(resetPasswordConfirm(new_password, token, setErrors, history));
  };

  return (
    <Formik
      initialValues={values}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {props => <ResetPasswordConfirmForm {...props} />}
    </Formik>
  );
};

export default ResetPassword;

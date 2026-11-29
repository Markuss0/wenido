import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";

import ResetPasswordForm from "./components/ResetPasswordForm";
import { resetPassword } from "../../../redux/actions/authActions";



const ResetPassword = ({ history }) => {
  const values = { email: "" };
  const dispatch = useDispatch();
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])
  const validationSchema = Yup.object({
    email: Yup.string()
        .email()
        .required(countrycode === "EN"?"Required field":"Pflichtfeld")
  });
  const handleSubmit = ({ email }, { setErrors }) => {
    dispatch(resetPassword(email, setErrors, history));
  };

  return (
    <Formik
      initialValues={values}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {props => <ResetPasswordForm {...props} />}
    </Formik>
  );
};

export default ResetPassword;

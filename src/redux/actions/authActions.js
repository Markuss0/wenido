import axios from "axios";

import { addNotif } from "./notifActions";
import {
  AUTH_FAIL,
  AUTH_SUCCESS,
  AUTH_PENDING, 
  START_LOADING_UI,
  STOP_LOADING_UI,
  START_LOADING_BUTTON,
  STOP_LOADING_BUTTON
} from "../types";

export const loadUser = () => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios
    .get("/api/user/")
    .then(response => {
      dispatch({ type: AUTH_SUCCESS, payload: response.data });
      dispatch({ type: STOP_LOADING_UI });
    })
    .catch(() => {
      dispatch({ type: AUTH_FAIL });
      dispatch({ type: STOP_LOADING_UI });
    });
};
export const social_login = (email,provider)=>(dispatch, getState)=>{
    dispatch({ type: START_LOADING_BUTTON });
    // axios
    //     .post("/api/auth/login/", email)
}

export const login = (user, setErrors, resetForm) => (dispatch, getState) => {
    dispatch({ type: START_LOADING_BUTTON });
  axios
    .post("/api/auth/login/", user)
    .then(response => {
      dispatch({ type: AUTH_SUCCESS, payload: response.data });
      dispatch({ type: STOP_LOADING_BUTTON });
      if (resetForm)
        resetForm();
      dispatch(
        addNotif({
          message: `Welcome ${getState().auth.user.first_name || ""}`,
          options: { variant: "info" }
        })
      );
    })
    .catch(error => {
      dispatch({ type: AUTH_FAIL });
      if (setErrors)
      setErrors(error.response.data);
      dispatch({ type: STOP_LOADING_BUTTON });
    });
};

export const register = (user, setErrors, resetForm) => dispatch => {
  dispatch({ type: START_LOADING_BUTTON });

  return axios
    .post("/api/auth/register/", user)
    .then(response => {
      dispatch({ type: AUTH_PENDING, payload: response.data });
      if (resetForm) resetForm();
      dispatch(addNotif({ message: "Registered" }));
      console.log("now sending email")
      // return so caller can await, and so we can chain for error handling
      return dispatch(sendVerificationEmail(user.email));
    })
    .then(() => {
      dispatch(addNotif({ message: "Verification email sent" }));
    })
    .catch(error => {
      console.log("ERROR: ", error);
      dispatch({ type: AUTH_FAIL });
      if (setErrors) setErrors(error.response?.data);
      else dispatch(login({ ...user, phone_number_or_email: user.email }));
      // rethrow if you want upstream handlers
      throw error;
    })
    .finally(() => {
      dispatch({ type: STOP_LOADING_BUTTON });
    });
};

export const sendVerificationEmail = (email) => dispatch => {
  dispatch({ type: START_LOADING_BUTTON });
  console.log("sending email now...")
  axios
    .post("/api/auth/sendVerificationEmail/", {email})
    .then(response => {
      dispatch({ type: AUTH_PENDING, payload: response.data });
      dispatch({ type: STOP_LOADING_BUTTON });
      
      dispatch(addNotif({ message: "VES." }));



    })
    .catch(error => {
      console.log("ERROR: ", error)
      dispatch({ type: AUTH_FAIL });
      
          console.log("will come")
          // dispatch({ type: TRY_SOCIAL_LOGIN });
          
      

      dispatch({ type: STOP_LOADING_BUTTON });
    });
};


export const logout = () => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.post("/api/auth/logout/").then(() => {
    dispatch({ type: AUTH_FAIL });
    dispatch({ type: STOP_LOADING_UI });
  });
};

export const changePassword = (
  data,
  setErrors,
  resetForm,
  history
) => dispatch => {
  dispatch({ type: START_LOADING_BUTTON });
  axios
    .put("/api/auth/change-password/", data)
    .then(response => {
      dispatch({ type: STOP_LOADING_BUTTON });
      resetForm();
      history.push("/profile");
      dispatch(
        addNotif({ message: "Your password has been changed successfully" })
      );
    })
    .catch(error => {
      setErrors(error.response.data);
      dispatch({ type: STOP_LOADING_BUTTON });
    });
};

export const resetPassword = (email, setErrors, history) => dispatch => {
  dispatch({ type: START_LOADING_BUTTON });
  axios
    .post("/api/auth/reset-password/", { email }) // request-reset-email
    .then(() => {
      dispatch({ type: STOP_LOADING_BUTTON });
      history.push("/login");
      dispatch(
        addNotif({
          message: "Reset password link sent to your email"
        })
      );
    })
    .catch(() => {
      setErrors({ email: "Unregistered email address" });
      dispatch({ type: STOP_LOADING_BUTTON });
    });
};

// export const requestResetEmail = (email)

export const resetPasswordConfirm = (
  password,
  token,
  setErrors,
  history
) => dispatch => {
  dispatch({ type: START_LOADING_BUTTON });
  axios
    .post("/api/auth/reset-password/confirm/", { password, token })
    .then(() => {
      dispatch({ type: STOP_LOADING_BUTTON });
      history.push("/login");
      dispatch(
        addNotif({
          message: "Password changed! You can login now."
        })
      );
    })
    .catch(error => {
      error.response.data.password &&
        setErrors({ new_password: "This password is too common." });
      dispatch({ type: STOP_LOADING_BUTTON });
    });
};

export const updateUser = (user, setErrors, history) => dispatch => {
  dispatch({ type: START_LOADING_BUTTON });
  axios
    .put("/api/user/", user)
    .then(response => {
      dispatch({ type: AUTH_SUCCESS, payload: response.data });
      dispatch({ type: STOP_LOADING_BUTTON });
      history.push("/profile");
      dispatch(
        addNotif({
          message: "Personal info was updated",
          options: { variant: "info" }
        })
      );
    })
    .catch(error => {
      setErrors(error.response.data);
      dispatch({ type: STOP_LOADING_BUTTON });
    });
};

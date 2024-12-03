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
 
  axios
    .post("/api/auth/register/", user)
    .then(response => {
      dispatch({ type: AUTH_PENDING, payload: response.data });
      try {
        // 1. Post registration data to the backend
        const response = fetch('/api/sendVerificationEmail', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(user.email),
        });
    
      } catch (error) {
        dispatch({ type: AUTH_FAIL });
      }
      dispatch({ type: STOP_LOADING_BUTTON });
      if (resetForm)
        resetForm();
      axios.
        post("/api/auth/sendVerificationEmail/", {email: user.email})
        .then(response => {
          console.log(response)
        })
      dispatch(addNotif({ message: "Verification Email sent." }));
      
    })
    .catch(error => {
      console.log("ERROR: ", error)
      dispatch({ type: AUTH_FAIL });
      if (setErrors)
        setErrors(error.response.data);
      else{
          console.log("will come")
          // dispatch({ type: TRY_SOCIAL_LOGIN });
          dispatch(login({...user,phone_number_or_email:user.email}));
      }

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

import {
    FETCH_USERS, 
    DELETE_USER, 
    START_LOADING_UI,
    STOP_LOADING_UI
} from '../../types';
import axios from "axios";
import {addNotif} from "../notifActions";

export const fetchUsers = () => dispatch => {
    
    dispatch({ type: START_LOADING_UI });
    axios
      .get("/api/auth/allusers/")
      .then(response => {
        dispatch({ type: FETCH_USERS, payload: response.data });
        dispatch({ type: STOP_LOADING_UI });
      })
  };

export function deleteUserInfoFromState(oldUser) {
  return {
    type: DELETE_USER,
    payload: oldUser
  }
}
export const deleteUser = (oldUser) => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.post(`/api/auth/deleteuser/`,oldUser, {
    headers: {
        'Content-Type': 'multipart/form-data'
    }
  })
  .then((response) =>{
    dispatch(
      addNotif({
          message: `User deleted!`,
          options: { variant: "info" }
      })
  );
    dispatch(deleteUserInfoFromState(oldUser));
    dispatch(fetchUsers());
    // dispatch({ type: FETCH_USERS, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  })
  .catch((error) =>{
    dispatch(
      addNotif({
          message: `Delete User failed.`,
          options: { variant: "error" }
      })
  );
  })
}
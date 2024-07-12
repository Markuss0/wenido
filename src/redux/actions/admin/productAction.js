import {
  FETCH_OLDPRODUCTS, 
  DELETE_OLDPRODUCT,
  START_LOADING_UI,
  STOP_LOADING_UI
} from '../../types';
import axios from "axios";
import {addNotif} from "../notifActions";

export const fetcProducts = () => dispatch => {
  
  dispatch({ type: START_LOADING_UI });
  axios
    .get("/api/products/oldproduct/")
    .then(response => {
      dispatch({ type: FETCH_OLDPRODUCTS, payload: response.data });
      dispatch({ type: STOP_LOADING_UI });
    })
};
export function deleteUserInfoFromState(oldproduct) {
  return {
    type: DELETE_OLDPRODUCT,
    payload: oldproduct
  }
}
export const deleteProduct = (oldData) => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.post(`/api/products/deleteproduct/`,oldData, {
    headers: {
        'Content-Type': 'multipart/form-data'
    }
  })
  .then((response) =>{
    dispatch(
      addNotif({
          message: `Products deleted!`,
          options: { variant: "info" }
      })
  );
    dispatch(deleteUserInfoFromState(oldData));
    dispatch(fetcProducts());
    // dispatch({ type: FETCH_USERS, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  })
  .catch((error) =>{
    dispatch(
      addNotif({
          message: `Delete products faild.!`,
          options: { variant: "error" }
      })
  );
  })
}


export const updateProduct = (oldData, newData) => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.post(`/api/products/updateproduct/`,newData, {
    headers: {
        'Content-Type': 'multipart/form-data'
    }
  })
  .then((response) =>{
    dispatch(
      addNotif({
          message: `Products updated!`,
          options: { variant: "info" }
      })
  );
    dispatch(deleteUserInfoFromState(newData));
    dispatch(fetcProducts());
    // dispatch({ type: FETCH_USERS, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  })
  .catch((error) =>{
    dispatch(
      addNotif({
          message: `Update products faild.!`,
          options: { variant: "error" }
      })
  );
  })
}
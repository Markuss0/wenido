import { FETCH_MY_PRODUCTS, FETCH_USER_PRODUCTS, FETCH_USER_DATA, START_LOADING_UI, STOP_LOADING_UI, DELETE_OLDPRODUCT, FETCH_USER_ADDRESS, FETCH_OLDPRODUCTS } from "../../types";
import axios from "axios";
import { addNotif } from "../notifActions";

export const addNewProduct = newProduct => dispatch => {
  dispatch({ type: START_LOADING_UI });

  axios.post(`/api/products/myproducts/`, newProduct, {
    headers: {
      "Content-Type": "multipart/form-data",
    }
  }).then(response => {
    dispatch(
      addNotif({
        message: `New product created!`,
        options: { variant: "info" }
      })
    );
    dispatch(fetchMyProducts());
    dispatch({ type: STOP_LOADING_UI });
  }).catch(error => {
    dispatch({ type: STOP_LOADING_UI });
    dispatch(
      addNotif({
        message: `Creating product failed!`,
        options: { variant: "error" }
      })
    );
    console.log(error.toString());
  });
};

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
  // console.log(oldData);
  dispatch({ type: START_LOADING_UI });
  axios.post(`/api/products/deleteproduct/`, oldData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
    .then((response) => {
      dispatch(
        addNotif({
          message: `Products deleted!`,
          options: { variant: "info" }
        })
      );
      dispatch(deleteUserInfoFromState(oldData));
      dispatch(fetchMyProducts());
      // dispatch({ type: FETCH_USERS, payload: response.data });
      dispatch({ type: STOP_LOADING_UI });
    })
    .catch((error) => {
      console.log(error);
      dispatch(
        addNotif({
          message: `Delete products failed!`,
          options: { variant: "error" }
        })
      );
      dispatch({ type: STOP_LOADING_UI });
    })
}

export const fetchMyProducts = () => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.get("/api/products/myproducts/").then(response => {
    dispatch({ type: FETCH_MY_PRODUCTS, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  });
};

export const fetchUserProducts = slug => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.get(`/api/products/userproducts/${slug}`).then(response => {
    dispatch({ type: FETCH_USER_PRODUCTS, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  });
};

export const fetchUserData = slug => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.get(`/api/products/userdata/${slug}`).then(response => {
    dispatch({ type: FETCH_USER_DATA, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  });
};

export const fetchUserAddress = slug => dispatch => {
  dispatch({ type: START_LOADING_UI });
  axios.get(`/api/products/useraddress/${slug}`).then(response => {
    dispatch({ type: FETCH_USER_ADDRESS, payload: response.data });
    dispatch({ type: STOP_LOADING_UI });
  });
};
export const updateProduct = (newData) => dispatch => {
  console.log("newData: ", newData);
  // dispatch({ type: START_LOADING_UI });
  axios.post(`/api/products/updateproduct/`,newData, {
    headers: {
      "Content-Type": "multipart/form-data",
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
          message: `Update products failed!`,
          options: { variant: "error" }
      })
  );
  })
}
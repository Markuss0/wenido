import {
    FETCH_CHAT, 
    START_LOADING_UI,
    STOP_LOADING_UI,
    FETCH_NEWMESSAGE,
    FETCH_USERS,
    
  } from '../types';
  import axios from "axios";
  import {addNotif} from "./notifActions";
  
  export const fetchChats = () => dispatch => {
    
    // dispatch({ type: START_LOADING_UI });
    axios
      .get("/api/chat/",)
      .then(response => {
        dispatch({ type: FETCH_CHAT, payload: response.data });
        // dispatch({ type: STOP_LOADING_UI });
      })
  };

  export const fetchUsers = () => dispatch => {
    
    // dispatch({ type: START_LOADING_UI });
    axios
      .get("/api/auth/allusers/",)
      .then(response => {
        dispatch({ type: FETCH_USERS, payload: response.data });
        // dispatch({ type: STOP_LOADING_UI });
      })
  };
  
  export const SaveChat = (newMessage) => dispatch => {
    // dispatch({ type: START_LOADING_UI });
    axios.post("/api/chat/save_new/", newMessage, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
      })
      .then((response) =>{
        dispatch(fetchChats());
        // dispatch({ type: FETCH_USERS, payload: response.data });
        // dispatch({ type: STOP_LOADING_UI });
      })
      .catch((error) =>{
        dispatch(
          addNotif({
              message: `Connect Server is faild!`,
              options: { variant: "error" }
              
          })
          
      );
      console.log('this is error:', error, newMessage)
      })
  }
  export const ReadMessages = (readedMessage) => dispatch => {
    // dispatch({ type: START_LOADING_UI });
    axios.post("/api/chat/read_message/", readedMessage, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
      })
      .then((response) =>{
        dispatch(fetchChats());
        // dispatch({ type: FETCH_USERS, payload: response.data });
        dispatch({ type: STOP_LOADING_UI });
      })
      .catch((error) =>{
        dispatch(
          addNotif({
              message: `Server connection failed!`,
              options: { variant: "error" }
          })
      );
      })
  }
  export const fetctNewMessage =() => dispatch => {
    // dispatch({ type: START_LOADING_UI });
    axios
      .get("/api/chat/newMessage/",)
      .then(response => {
        dispatch({ type: FETCH_NEWMESSAGE, payload: response.data });
        // dispatch({ type: STOP_LOADING_UI });
      })
  }
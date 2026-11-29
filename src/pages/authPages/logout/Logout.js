import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import Button from "@material-ui/core/Button";

import { logout } from "../../../redux/actions/authActions";
// import DialogTitle from "@components/layouts/DialogTitle";
import DialogTitle from "../../../components/layouts/DialogTitle";

/* import { TranslatorProvider, useTranslate } from "react-translate";
let translations = {
  locale: "ge",
  Home: {
    "Are you sure you want to logout": "Möchten Sie sich abmelden?",
    "No, Cancel":"Nein, Abbrechen",
    "Yes, Logout": "Ja, Ausloggen",
  }
}; */

const Logout = ({ history }) => {
  const dispatch = useDispatch();
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])
  const handleSubmit = () => {
    dispatch(logout());
  };

  const handleClose = () => {
    history.goBack();
  };

  return (
    <Dialog open onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle onClose={handleClose}>Ausloggen</DialogTitle>
      <DialogContent>
        <DialogContentText>{countrycode === "EN"?"Are you sure you want to logout": "Möchten Sie sich abmelden?"}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="outlined">
          {countrycode === "EN"?"No, Cancel":"Nein, Abbrechen"}
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="secondary">
          {countrycode === "EN"?"Yes, Logout": "Ja, Ausloggen"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Logout;

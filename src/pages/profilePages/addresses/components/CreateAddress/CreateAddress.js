import React, {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import { useTheme } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import Dialog from "@material-ui/core/Dialog";

import CreateAddressForm from "./CreateAddressForm";
import DialogTitle from "../../../../../components/layouts/DialogTitle";
import { createAddress } from "../../../../../redux/actions/profileActions/AddressActions";

// import { TranslatorProvider, useTranslate } from "react-translate";
/* let translations = {
  locale: "de",
  Home: {
    "Add Address": "Adresse hinzufügen",
  }
}; */

const CreateAddress = ({ fullScreen, open, handleClose, onSubmit }) => {
  const theme = useTheme();
  const responsiveFullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const dispatch = useDispatch();
  const [errors, setErrors] = useState([])
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])
  const handleSubmit = (address) => {
    dispatch(createAddress(address, setErrors,onSubmit || handleClose));
  };

  return (
    <React.Fragment>
      <Dialog
        fullScreen={fullScreen || responsiveFullScreen}
        open={open}
        onClose={handleClose}
        fullWidth
      >
        <DialogTitle onClose={handleClose}>{countrycode === "EN"?"Add Address": "Adresse hinzufügen"}</DialogTitle>
        <CreateAddressForm handleClose={handleClose} handleSubmit={handleSubmit} errors={errors}/>
      </Dialog>
    </React.Fragment>
  );
};

export default CreateAddress;

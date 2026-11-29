import React, {useEffect} from "react";
import Button from "@material-ui/core/Button";

// import AddLocationIcon from "@components/icons/AddLocation";
import AddLocationIcon from "../../../../../components/icons/AddLocation";
// import { TranslatorProvider, useTranslate } from "react-translate";
import {useSelector} from "react-redux";
/* let translations = {
  locale: "de",
  Home: {
    "Add new address": "Neue Adresse hinzufügen",
  }
}; */
const CreateAddressButton = ({ noIcon, setOpen }) => {
    const countrycode = useSelector(state =>state.lang.countrycode);

    useEffect(()=>{},[countrycode])
  return (
    <Button
      style={{
        width: "100%",
        border: "4px dashed #b8b8b8",
        height: "100%",
        alignItems: "center",
        fontSize: "1.5rem",
        color: "rgba(0, 0, 0, 0.54)",
        fontWeight: "bold",
        display: "block"
      }}
      onClick={() => setOpen(true)}
    >
      {noIcon === false && (
        <AddLocationIcon
          style={{ fontSize: "75px", display: "block", margin: "auto" }}
          color="action"
        />
      )}
        {countrycode === "EN"?"Add new address": "Neue Adresse hinzufügen"}
    </Button>
  );
};

CreateAddressButton.defaultProps = {
  noIcon: false
};

export default CreateAddressButton;

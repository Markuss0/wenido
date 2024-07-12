import React from "react";
import { useSelector } from "react-redux";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";

// import LoadingButton from "@components/loading/LoadingButton";
import LoadingButton from "../../../../components/loading/LoadingButton";
/* import { TranslatorProvider, useTranslate } from "react-translate";
let translations = {
  locale: "de",
  Home: {
    "First name":"Vorname",
    "Last name": "Nachname",
    "Phone Number":"Telefonnummer",
    "Email":"Email",
    "Update":"Aktualiesieren"
  }
}; */
const PersonalInfoEditForm = props => {
  const {
    values: { first_name, last_name, phone_number },
    errors,
    handleSubmit,
    handleChange,
    dirty,
    isValid
  } = props;
  const { loading } = useSelector(state => state.auth);
  const { classes } = props;

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3} className={classes.wrapper}>
        <Grid item md={6} xs={12}>
          <TextField
            name="first_name"
            label="Vorname"
            fullWidth
            helperText={errors.first_name}
            error={Boolean(errors.first_name)}
            value={first_name}
            onChange={handleChange}
            autoFocus
          />
        </Grid>
        <Grid item md={6} xs={12}>
          <TextField
            name="last_name"
            label="Nachname"
            fullWidth
            helperText={errors.last_name}
            error={Boolean(errors.last_name)}
            value={last_name}
            onChange={handleChange}
          />
        </Grid>
        <Grid item md={6} xs={12}>
          <TextField
              name="phone_number"
              label="Telefonnummer"
              fullWidth
              helperText={errors.phone_number}
              error={Boolean(errors.phone_number)}
              value={phone_number}
              onChange={handleChange}
          />
        </Grid>
      </Grid>
      <LoadingButton
        type="submit"
        fullWidth
        color="primary"
        disabled={!dirty || loading || !isValid}
        className={classes.button}
      >
        Aktualiesieren
      </LoadingButton>
    </form>
  );
};

export default PersonalInfoEditForm;

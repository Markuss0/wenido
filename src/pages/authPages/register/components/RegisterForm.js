import React, {useEffect} from "react";
import { Link } from "react-router-dom";
import Grid from "@material-ui/core/Grid";
import Avatar from "@material-ui/core/Avatar";
import TextField from "@material-ui/core/TextField";
import MUILink from "@material-ui/core/Link";
import Typography from "@material-ui/core/Typography";
import Container from "@material-ui/core/Container";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";

import useStyles from "../../AuthFromsStyles";
// import LoadingButton from "@components/loading/LoadingButton";
import LoadingButton from "../../../../components/loading/LoadingButton";
// import { TranslatorProvider, useTranslate } from "react-translate";
import {useSelector} from "react-redux";

/* let translations = {
  locale: "de",
  Home: {
    "Register": "Registrieren",
    "First Name":"Vorname",
    "Last Name": "Nachname",
    "Email":"Email",
    "Password":"",
    "You already have an account? Login":"Du hast bereits ein Konto? Log dich ein"
  }
}; */

const RegisterForm = props => {
  const {
    values: { first_name, last_name, email, password },
    errors,
    handleSubmit,
    handleChange,
    isValid
  } = props;
  const classes = useStyles();
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])

  return (
    <Container component="main" maxWidth="xs">
      <div className={classes.root}>
        <Avatar className={classes.avatar}>
          <AccountCircleIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          {countrycode === "EN"?"Register": "Registrieren"}
        </Typography>
        <form className={classes.form} noValidate onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                autoFocus
                required
                name="first_name"
                variant="outlined"
                fullWidth
                id="first_name"
                label={countrycode === "EN"?"First Name":"Vorname"}
                helperText={errors.first_name}
                error={
                  Boolean(errors.first_name) || Boolean(errors.non_field_errors)
                }
                value={first_name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                variant="outlined"
                required
                fullWidth
                id="last_name"
                label={countrycode === "EN"?"Last Name": "Nachname"}
                name="last_name"
                helperText={errors.last_name}
                error={
                  Boolean(errors.last_name) || Boolean(errors.non_field_errors)
                }
                value={last_name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                variant="outlined"
                required
                fullWidth
                id="email"
                label="Email"
                name="email"
                helperText={errors.email}
                error={
                  Boolean(errors.email) ||
                  Boolean(errors.non_field_errors)
                }
                value={email}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                variant="outlined"
                required
                fullWidth
                name="password"
                label={countrycode === "EN"?"Password":""}
                type="password"
                id="password"
                helperText={errors.password}
                error={
                  Boolean(errors.password) || Boolean(errors.non_field_errors)
                }
                value={password}
                onChange={handleChange}
              />
            </Grid>
            {errors.non_field_errors && (
              <Typography
                variant="body1"
                className={classes.customError}
                color="error"
              >
                {errors.non_field_errors}
              </Typography>
            )}
          </Grid>
          <LoadingButton
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            className={classes.submit}
            disabled={!isValid}
          >
            {countrycode === "EN"?"Register": "Registrieren"}
          </LoadingButton>
          <MUILink component={Link} to="/login" variant="body2" style={{color:'black'}}>
            {countrycode === "EN"?"You already have an account? Login":"Du hast bereits ein Konto? Log dich ein"}
          </MUILink>
        </form>
      </div>
    </Container>
  );
};

export default RegisterForm;

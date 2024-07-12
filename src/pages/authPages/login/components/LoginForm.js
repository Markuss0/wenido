import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Avatar from "@material-ui/core/Avatar";
import TextField from "@material-ui/core/TextField";
import MUILink from "@material-ui/core/Link";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import Container from "@material-ui/core/Container";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";

import useStyles from "../../AuthFromsStyles";
import LoadingButton from "../../../../components/loading/LoadingButton";
import SocialButtonsContainer from "./SocialButtonsContainer";
// import { TranslatorProvider, useTranslate } from "react-translate";
import { useSelector } from "react-redux";
/* let translations = {
  locale: "de",
  Home: {
    "Log In": "Einloggen",
    "Email Address": "E-Mail-Adresse",
    Password: "",
    "Forgot password?": " vergessen?",
    "Don’t have an account? Register":
      "Du hast noch kein Konto? Registrier dich jetzt",
  },
}; */
const LoginForm = (props) => {
  const {
    values: { phone_number_or_email, password },
    errors,
    handleSubmit,
    handleChange,
    isValid,
  } = props;
  const countrycode = useSelector((state) => state.lang.countrycode);
  // console.log("cc", countrycode);

  useEffect(() => {}, [countrycode]);

  const classes = useStyles();
  return (
    <Container component="main" maxWidth="xs">
      <div className={classes.root}>
        <Avatar className={classes.avatar}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          {countrycode === "EN" ? "Log In" : "Einloggen"}
        </Typography>
        <form className={classes.form} noValidate onSubmit={handleSubmit}>
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="phone_number_or_email"
            label={countrycode === "EN" ? "Email Address" : "E-Mail-Adresse"}
            name="phone_number_or_email"
            autoComplete="phone_number_or_email"
            helperText={errors.phone_number_or_email}
            error={
              Boolean(errors.phone_number_or_email) ||
              Boolean(errors.non_field_errors)
            }
            value={phone_number_or_email}
            onChange={handleChange}
            autoFocus
          />
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="password"
            label={countrycode === "EN" ? "Password" : ""}
            type="password"
            id="password"
            autoComplete="current-password"
            helperText={errors.password}
            error={Boolean(errors.password) || Boolean(errors.non_field_errors)}
            value={password}
            onChange={handleChange}
          />
          {errors.non_field_errors && (
            <Typography
              variant="body1"
              className={classes.customError}
              color="error"
            >
              {errors.non_field_errors}
            </Typography>
          )}
          <LoadingButton
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            className={classes.submit}
            disabled={!isValid}
          >
            {countrycode === "EN" ? "Log In" : "Einloggen"}
          </LoadingButton>

          <Grid container>
            <Grid item xs>
              <MUILink
                component={Link}
                to="/reset-password"
                variant="body2"
                style={{ color: "black" }}
              >
                {countrycode === "EN"
                  ? "Forgot password?"
                  : " vergessen?"}
              </MUILink>
            </Grid>
            <Grid item>
              <MUILink
                component={Link}
                to="/register"
                variant="body2"
                style={{ color: "black" }}
              >
                {countrycode === "EN"
                  ? "Don’t have an account? Register"
                  : "Du hast noch kein Konto? Registrier dich jetzt"}
              </MUILink>
            </Grid>
          </Grid>
        </form>
        <SocialButtonsContainer />
      </div>
    </Container>
  );
};

export default LoginForm;

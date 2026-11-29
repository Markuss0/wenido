import React, {useEffect} from "react";
import Avatar from "@material-ui/core/Avatar";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import Container from "@material-ui/core/Container";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";

import useStyles from "../../AuthFromsStyles";
// import LoadingButton from "@components/loading/LoadingButton";
import LoadingButton from "../../../../components/loading/LoadingButton";
// import { TranslatorProvider, useTranslate } from "react-translate";
import {useSelector} from "react-redux";
/* let translations = {
  locale: "de",
  Home: {
    "Change password": "",
    "Old password":"",
    "New password": "",
    "Repeat new password":"",
  }
};*/
const LoginForm = props => {
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])
  const {
    values: { old_password, new_password, new_password2 },
    errors,
    handleSubmit,
    handleChange,
    isValid
  } = props;
  const classes = useStyles();

  return (
    <Container component="main" maxWidth="xs">
      <div className={classes.root}>
        <Avatar className={classes.avatar}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          {countrycode === "EN"?"Change password": ""}
        </Typography>
        <form className={classes.form} noValidate onSubmit={handleSubmit}>
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="old_password"
            label={countrycode === "EN" ? "Old password":""}
            name="old_password"
            type="password"
            helperText={errors.old_password}
            error={
              Boolean(errors.old_password) || Boolean(errors.non_field_errors)
            }
            value={old_password}
            onChange={handleChange}
            autoFocus
          />
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="new_password"
            label= {countrycode ==="EN"?"New password": ""}
            type="password"
            id="new_password"
            helperText={errors.new_password}
            error={
              Boolean(errors.new_password) || Boolean(errors.non_field_errors)
            }
            value={new_password}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="new_password2"
            label={countrycode === "EN"?"Repeat new password":""}
            type="password"
            id="new_password2"
            helperText={errors.new_password2}
            error={
              Boolean(errors.new_password2) || Boolean(errors.non_field_errors)
            }
            value={new_password2}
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
            {countrycode === "EN"?"Change password": ""}
          </LoadingButton>
        </form>
      </div>
    </Container>
  );
};

export default LoginForm;

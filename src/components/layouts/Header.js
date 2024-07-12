import React, { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import Badge from "@material-ui/core/Badge";
import Toolbar from "@material-ui/core/Toolbar";
import Button from "@material-ui/core/Button";
import Link from "@material-ui/core/Link";
import IconButton from "@material-ui/core/IconButton";
import ProfileIcon from "@material-ui/icons/Person";
import MailIcon from "@material-ui/icons/Mail";
import Search from "../../pages/productPages/products/components/Filters/Search";
import { useDispatch, useSelector, connect } from "react-redux";

import Dropdown from "react-dropdown";
import "react-dropdown/style.css";
import "./layout.css";

import PropTypes from "prop-types";
import Avatar from "@material-ui/core/Avatar";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemAvatar from "@material-ui/core/ListItemAvatar";
import ListItemText from "@material-ui/core/ListItemText";
import Dialog from "@material-ui/core/Dialog";
import PersonIcon from "@material-ui/icons/Person";
import Typography from "@material-ui/core/Typography";
import { bindActionCreators } from "redux";
import { fetctNewMessage } from "../../redux/actions/chatActions";
import * as actionCreators from "../../redux/actions/chatActions";

import "react-flags-select/css/react-flags-select.css";
import { SetLang } from "../../redux/actions/langAction";

const emails = ["username@gmail.com", "user02@gmail.com"];

const useStyles = makeStyles((theme) => ({
  rightItems: {
    marginLeft: "auto",
    display: "flex",
    alignItems: "center",
  },
  shopButton: {
    marginLeft: theme.spacing(1),
  },
  title: {
    marginRight: theme.spacing(1),
  },
  dialog: {
    position: "absolute",
    right: "4%",
    top: "1.5%",
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 120,
  },
  selectEmpty: {
    marginTop: theme.spacing(2),
  },
  Dropdown:
  {
    border: "0"
  },
}));
function SimpleDialog(props) {
  const classes = useStyles();
  const { onClose, selectedValue, open } = props;
  // console.log("this is header", props);
  const handleClose = () => {
    onClose(selectedValue);
  };
  var new_messages = useSelector((state) => state.chat.new_messages);
  const handleListItemClick = (value) => {
    onClose(value);
  };

  return (
    <Dialog
      onClose={handleClose}
      aria-labelledby="simple-dialog-title"
      open={open}
      classes={{
        paper: classes.dialog,
      }}
    >
      <List>
        {new_messages.length > 0 &&
          new_messages.map((new_message) => (
            <ListItem
              button
              onClick={() => handleListItemClick(new_message)}
              key={new_message.id}
              component={RouterLink}
              to="/chats"
            >
              <ListItemAvatar>
                <Avatar className={classes.avatar}>
                  <PersonIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={new_message.user_name}
                secondary={
                  <React.Fragment>
                    <Typography
                      component="span"
                      variant="body2"
                      className={classes.inline}
                      color="textPrimary"
                    >
                      {new_message.product_title}
                    </Typography>{" "}
                    
                  </React.Fragment>
                }
              />
            </ListItem>
          ))}
      </List>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

const Header = (props) => {
  const classes = useStyles();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const theme = useTheme();
  const dispatch = useDispatch();
  var new_messages = useSelector((state) => state.chat.new_messages);
  const matches = useMediaQuery(theme.breakpoints.down("xs"));
  const [open, setOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(emails[1]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setSelectedValue(value);
  };
  const onSelectFlag = (countryCode) => {
    console.log(countryCode.value);
    dispatch(SetLang(countryCode.value));
  };



  useEffect(() => {
    dispatch(fetctNewMessage());
  }, [dispatch]);

  const countries = ["DE", "EN"];

  const authNav = (
    <div className={classes.rightItems}>
      <Button
        className="border-0 outline-none"
        component={RouterLink}
        to="/products/filter"
        style={{
          height: "2.5rem",
          padding: "2px 8px",
          borderRadius: 10,
          backgroundColor: "#f6e05e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",

        }}
      >
        <p style={{ color: "black", fontSize: "0.8rem", marginBottom: "0" }}>Trade&nbsp;Now</p>
      </Button>
      {new_messages.length > 0 && (
        <IconButton
          aria-label="show 4 new mails"
          color="inherit"
          onClick={handleClickOpen}
        >
          <Badge badgeContent={props.new_messages.length} color="secondary">
            <MailIcon />
          </Badge>
        </IconButton>
      )}
      <SimpleDialog
        selectedValue={selectedValue}
        open={open}
        onClose={handleClose}
      />
      {new_messages.length === 0 && (
        <IconButton color="inherit" component={RouterLink} to="/chats">
          <MailIcon />
        </IconButton>
      )}
      <Dropdown
        controlClassName="custom-dropdown-control"
        menuClassName="custom-dropdown"
        placeholderClassName="custom-dropdown"
        className={classes.Dropdown}
        options={countries}
        onChange={onSelectFlag}
        value={countries[0]}
      />
      <IconButton component={RouterLink} to="/profile" color="inherit">
        <ProfileIcon />
      </IconButton>
    </div>
  );

  const guestNav = (
    <div className={classes.rightItems}>
      <Dropdown
        controlClassName="custom-dropdown-control"
        menuClassName="custom-dropdown"
        placeholderClassName="custom-dropdown"
        options={countries}
        onChange={onSelectFlag}
        value={countries[0]}
      />
      <Button component={RouterLink} to="/login" color="inherit">
        Einloggen
      </Button>
      <Button component={RouterLink} to="/register" color="inherit">
        Registrieren
      </Button>
    </div>
  );

  return (
    <React.Fragment>
      <div position="static" color={"transparent"} style={{ width: "100%" }}>
        <Toolbar>
          <Link
            component={RouterLink}
            to="/products"
            variant="h6"
            color="inherit"
            className={classes.title}
            underline={"none"}
          >
            <img
              src={"https://wenido.com/media/logo.png"}
              alt="logo png"
              width={150}
            />
          </Link>
          {!matches && <Search />}
          {isAuthenticated === false ? guestNav : authNav}
        </Toolbar>
      </div>
      {matches && <Search />}
    </React.Fragment>
  );
};

function mapStateToProps(state) {
  return {
    new_messages: state.chat.new_messages,
  };
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      ...actionCreators,
    },
    dispatch
  );
}

const HeaderComponent = connect(mapStateToProps, mapDispatchToProps)(Header);

export default HeaderComponent;

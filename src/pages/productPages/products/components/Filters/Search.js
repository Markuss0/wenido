import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import useReactRouter from "use-react-router";
import queryString from "query-string";
import InputBase from "@material-ui/core/InputBase";
import IconButton from "@material-ui/core/IconButton";
import SearchIcon from "@material-ui/icons/Search";
import ClearIcon from "@material-ui/icons/Clear";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    [theme.breakpoints.down("xs")]: {
      border: "1px solid yellow",
    },
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1,
  },
  iconButton: {
    background: "#f6e05e",
    borderRadius: 0,
  },
  form: {
    border: "1px solid rgba(0,0,0,0.2)",
    borderRadius: "15px",
    width: "35%",

    margin: theme.spacing(1),
    [theme.breakpoints.down("xs")]: {
      margin: theme.spacing(1, 0),
      width: "100%",
    },
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: "15%",
  },
}));

const Search = () => {
  const { history, location } = useReactRouter();
  const parsed = queryString.parse(location.search);
  const [value, setValue] = useState(parsed.search || "");
  const [clear, setClear] = useState(false);
  const classes = useStyles();

  const handleSubmit = (event) => {
    event.preventDefault();
    history.push(`/products/filter?search=${value}`);
  };

  return (
    <form
      onMouseEnter={() => setClear(true)}
      onMouseLeave={() => setClear(false)}
      onSubmit={handleSubmit}
      className={classes.form}
    >
      {/* {value && clear && (
        <IconButton className={classes.iconButton} onClick={() => setValue("")}>
          <ClearIcon fontSize="small" />
        </IconButton>
      )} */}
      {/*----------------------search------------------------*/}
      <InputBase
        className={classes.input}
        placeholder="Search in products"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <IconButton className={classes.iconButton} onClick={handleSubmit}>
        <SearchIcon fontSize="small" />
      </IconButton>
    </form>
  );
};

export default Search;

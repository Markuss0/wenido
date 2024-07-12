import React, { useEffect } from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Grid from "@material-ui/core/Grid";
import Button from "@material-ui/core/Button";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import PersonIcon from "@material-ui/icons/Person";
import EmailIcon from "@material-ui/icons/Email";
import PhoneIcon from "@material-ui/icons/Phone";
import LocationIcon from "@material-ui/icons/LocationOn";
import CloseIcon from "@material-ui/icons/Close";
import IconButton from "@material-ui/core/IconButton";

import Icon from '@material-ui/core/Icon';
import ProductCard from "../../productPages/ProductsFilter/components/ProductCard";



import Sidebar from "../Sidebar";
import ProductItem from "../../productPages/products/components/ProductItem";
import { fetchUserProducts, fetchUserData, fetchUserAddress } from "../../../redux/actions/profileActions/MyProductActions";

/* import { TranslatorProvider, useTranslate } from "react-translate";
let translations = {
  locale: "DE",
  Home: {
    "All Products": "Alle Produkte",
    "Add new product":"Neues Produkt hinzufügen",
  }
}; */

const useStyles = makeStyles(theme => ({
  root: {
    marginTop: theme.spacing(3)
  },
  padding: {
    padding: theme.spacing(2)
  },
  header: {
    marginTop: theme.spacing(2)
  },
  button: {
    padding: theme.spacing(1.3)
  },
  grid: {
    width: "100%",
    display: "grid",
    justifyContent: "center",
    alignItems: "center",
    gridTemplateColumns: "repeat(auto-fill, 15rem)",
    gridTemplateRows: "repeat(auto-fill, 15rem)",
  },
  UserData: {
    borderWidth: "initial",
    borderRadius: "1rem",
    borderColor: "#f6e05f",
    marginBottom: "auto"
  },
}));

const UserProducts = ({ match, history, location }) => {
  const products = useSelector(state => state.profile.userProducts);
  const user = useSelector(state => state.profile.userData);
  const address = useSelector(state => state.profile.userAddress);


  const countrycode = useSelector(state => state.lang.countrycode);
  const { slug } = match.params;
  useEffect(() => { }, [countrycode])

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchUserData(slug));

  }, [dispatch]);
  useEffect(() => {
    dispatch(fetchUserProducts(slug));

  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchUserAddress(slug));

  }, [dispatch]);

  const classes = useStyles();
  return (
    <Grid>

      <div>

        <Grid>
          <div>
              <IconButton onClick={() => history.goBack()} className={classes.right} style={{float:"right",  marginBottom: "0.5rem"}}>
                <CloseIcon />
              </IconButton>
          </div>
          <Grid className={Paper} style={{ overflowY: 'hidden', width: '100%' }}>
      
            <Grid item md="12" xs={12} style={{ textAlign: "center", overflowX: "auto" }} className={classes.mb2, classes.paddingleft, classes.UserData}>
              <div>

                <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: "bold", marginTop: "1rem", marginBottom: "1rem", }}>
                  User Data
           
            </p>

              </div>

              {user.map(user_one => (
                <div style={{ textAlign: "center", content: "center" }} className="inline-flex items-center">
                  <div style={{ marginBottom: "1rem", marginRight: "1rem", marginLeft: "1rem" }} >
                    <PersonIcon className={classes.Icon} />
                    <p className="text-sm">
                      {user_one.first_name + " " + user_one.last_name}
                    </p>
                  </div>
                  <div style={{ marginBottom: "1rem", marginRight: "1rem" }}>
                    <EmailIcon className={classes.Icon} />
                    <p className="text-sm">
                      {user_one.email}
                    </p>
                  </div>

                  <div style={{ marginBottom: "1rem", marginRight: "1rem" }}>
                    <PhoneIcon className={classes.Icon} />
                    <p className="text-sm ">
                      {user_one.phone_number}
                    </p>
                  </div>
                  {address.map(address_one => (
                    <div style={{ marginBottom: "1rem", marginRight: "1rem" }}>
                      <LocationIcon className={classes.Icon} />
                      <p className="text-sm">
                        {address_one.place_name}
                      </p>
                    </div>
                  ))}

                </div>))}



            </Grid>
         
            <Grid item md="12" xs={12} style={{ marginTop: "2rem", marginBottom: "2rem", textAlign: "center" }} className={classes.mb2, classes.paddingleft, classes.UserData}>
              <div>
                <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem", marginTop: "1rem" }}>
                  {countrycode === "EN" ? "User Products" : "Benutzer Produkte"}

                </p>
              </div>
              <Grid item xs={12} md={14} className="h-screen" style={{ overflowY: "auto" }}>
                {products.map((product, key) => {
                  return <ProductCard key={key} product={product} />;
                })}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </div>
    </Grid >
  );
};

export default UserProducts;

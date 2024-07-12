import React, {useEffect} from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Link as RouterLink } from "react-router-dom";
import {useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Grid from "@material-ui/core/Grid";
import Button from "@material-ui/core/Button";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";

import Sidebar from "../Sidebar";
import ProductItem from "../../productPages/products/components/ProductItem";
import {fetchMyProducts, deleteProduct} from "../../../redux/actions/profileActions/MyProductActions";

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
  }
}));

const MyProducts = ({history}) => {
  const products = useSelector(state => state.profile.myProducts);
  const countrycode = useSelector(state =>state.lang.countrycode);

  useEffect(()=>{},[countrycode])

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchMyProducts());
  }, [dispatch]);

  const handleDeleteItem = (product) => {

    let text = ""
    if (countrycode === "EN")
      text = "Are you sure you want to delete this item?";
    else if (countrycode === "DE")
      text = "Sind Sie sicher, dass Sie diesen Artikel löschen möchten?";

    if (window.confirm(text))
    {
      dispatch(deleteProduct(product));
    }

  };

  const handleUpdateItem = (product) => {
    /* let text = ""
    if (countrycode === "EN")
      text = "Are you sure you want to delete this item?";
    else if (countrycode === "DE")
      text = "Sind Sie sicher, dass Sie diesen Artikel löschen möchten?"; */

    var new_product = Object.assign({}, product);
    new_product.id = 15;

    history.push(`/products/${product.slug}/edit`);

    // dispatch(updateProduct(product, new_product));

  };

  const classes = useStyles();
  return (
    <Sidebar activeItem="allProducts">
      <Typography className={classes.header} variant="h5">
        {countrycode === "EN"?"All Products": "Alle Produkte"}
      </Typography>
      <Paper className={classes.root}>
        <Grid container spacing={2} className={classes.padding}>
              {products.map(product => (
                  <Grid key={product.id} item md={3} xs={12}>
                    <div style={{marginBottom:"1rem", height:"15rem"}}>
                      <ProductItem product={product} history={history} />
                    </div>
                    <div style={{width:"100%", display:"flex"}}>
                    <Button
                      className="border-0 outline-none"
                      component={RouterLink}
                      onClick={() => {handleUpdateItem(product)}}
                      style={{
                        margin: "auto",
                        marginTop: "0.5rem",
                        marginRight: "0.5rem",
                        width: "15%",
                        height: "2.5rem",
                        borderRadius: 10,
                        backgroundColor: "#f6e05e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <p style={{ color: "black", fontSize: "1.3rem", marginBottom: "0" }}>{countrycode === "EN"? "\u270E": "\u270E"}</p>
                    </Button>
                    <Button
                      className="border-0 outline-none"
                      component={RouterLink}
                      onClick={() => {handleDeleteItem(product)}}
                      style={{
                        margin: "auto",
                        marginTop: "0.5rem",
                        marginLeft: "0.5rem",
                        width: "15%",
                        height: "2.5rem",
                        borderRadius: 10,
                        backgroundColor: "#ff2937",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <p style={{ color: "white", fontSize: "1.3rem", marginBottom: "0" }}>{countrycode === "EN"? "\u2715": "\u2715"}</p>
                    </Button>
                    </div>

                  </Grid>
              ))}
        </Grid>
        <Button
          component={Link}
          to="/profile/products/add"
          color="primary"
          fullWidth
          size="large"
          className={classes.button}
        >
          {countrycode === "EN"?"Add new product":"Neues Produkt hinzufügen"}
        </Button>

      </Paper>
    </Sidebar>
  );
};

export default MyProducts;

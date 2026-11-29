import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import ProductItem from "./components/ProductItem";

import "react-responsive-carousel/lib/styles/carousel.min.css";
import Categorylist from "./components/Categorylist";


import { fetchProducts } from "../../../redux/actions/productActions";
import { fetchFavoriteProducts } from "../../../redux/actions/profileActions/FavoriteProductsActions";



const useStyles = makeStyles((theme) => ({
  root: {
    marginTop: theme.spacing(1),
  },
  grid: {
    width: "100%",
    display: "grid",
    justifyContent: "center",
    alignItems: "center",
    gridTemplateColumns: "repeat(auto-fill, 15rem)",
    gridTemplateRows: "repeat(auto-fill, 15rem)",
    gridGap: "2rem",
    marginBottom: "3rem",
  },
}));

const Products = ({ history, location }) => {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const {products: productsRaw} = useSelector((state) => state.products);
  const classes = useStyles();
  const dispatch = useDispatch();
  const countrycode = useSelector((state) => state.lang.countrycode);
  const { favoriteProducts: favorites } = useSelector((state) => state.profile);


  useEffect(() => { }, [countrycode]);
  useEffect(() => {
    dispatch(fetchProducts(location.search));
  }, [location.search, dispatch]);


  // fetch favorite products start
  useEffect(() => {
    dispatch(fetchFavoriteProducts());
  }, [dispatch]);

  useEffect(() => {
    const ids = favorites.map(fav => fav.id);
    setFavoriteIds(ids);
  }, [favorites])

  const products = productsRaw.map(product => {
    const isFavorite = favoriteIds.includes(product.id);

    return ({
      ...product,
      isFavorite
    })
  });
  // fetch favorite products end

  return (
    <Grid container spacing={2} className={classes.root}>
      <Grid container style={{marginTop:"3rem"}}>
        <p className="text-5xl font-bold text-gray-800 text-center w-full mt-4">
          {countrycode === "DE"
            ? "tauschen statt verkaufen."
            : "Trade instead of sell."}
        </p>
        <h1 className="text-lg text-gray-800 text-center w-full mt-4">
          {countrycode === "DE"
            ? "Der Tausch ist seit jeher ein Stützpfeiler unserer Gesellschaft."
            : "Exchange has always been a cornerstone of our society."}
        </h1>
        <h1 className="text-lg text-gray-800 text-center w-full mt-2">
          {countrycode === "DE"
            ? "Mit Wenido wollen wir einen Teil dieser alten Kunst wieder zum Leben erwecken."
            : "With Wenido we want to bring part of this old art back to life."}
        </h1>
      </Grid>
      <Grid container>
        <p className="text-4xl font-bold text-gray-800 text-center  w-full mt-20">
          {countrycode === "EN"
            ? "What do you want to trade?"
            : "Was möchtest du tauscdhen?"}
        </p>
      </Grid>
      <Grid
        container
        spacing={2}
        style={{ paddingTop: 10 }}
        justify="center"
        alignItems="center"
      >
        <Grid item xs={12} sm={12} md={10} lg={6}>
          <Categorylist />
        </Grid>
      </Grid>
      <Grid container>
        <p className="text-4xl font-bold text-gray-800 text-center  w-full mt-20">
          {countrycode === "EN"
            ? "Discover new products"
            : "Neue Produkte entdecken"}
        </p>
      </Grid>

      {/*<Grid container spacing={2}>*/}
      {/*   <Grid item md={3} xs={12}>*/}
      {/*       <Categories />*/}
      {/*   </Grid>*/}
      {/*   <Grid item md>*/}
      {/*       <SearchInResults />*/}
      {/*   </Grid>*/}
      {/*</Grid>*/}
      {/*<Grid container>*/}
      {/*   <SubmittedFilters />*/}
      {/*</Grid>*/}

      

      <Grid container alignItems="center">
        {/*<Ordering location={location}/>*/}
        <Grid container  alignItems="center" style={{ marginBottom:"1rem" }}>
        <button
          className="p-3 text-white font-bold text-lg border-0 translate-x-24 mb-8 mt-3 rounded-md m-auto outline-none"
          style={{ backgroundColor: "#f6e05e", marginBottom:"1rem" }}
          onClick={() => history.push("/products/filter")}
        >
          {countrycode === "EN"
            ? "Are you finding all products?"
            : "Findest du alle Produkte?"}
        </button>
        </Grid>
        <div className={classes.grid}>
          {products.map((product, key) => {
            if (key > 7) return;
            return <ProductItem product={product} history={history} />;
          })}
        </div>
        {/*<Pagination location={location}/>*/}
      </Grid>
    </Grid>
  );
};

export default Products;

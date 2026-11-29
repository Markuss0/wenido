import React, { useEffect, useState } from "react";
import Grid from "@material-ui/core/Grid";
import FilterLists from "./FilterLists";
import ProductCard from "./components/ProductCard";
import { makeStyles } from "@material-ui/core/styles";
import DisplayPlace from "../../../components/MapBox/DisplayPlace";
import { fetchProducts } from "../../../redux/actions/productActions";
import { useSelector, useDispatch } from "react-redux";
import queryString from "query-string";
import useMediaQuery from '@material-ui/core/useMediaQuery';

const isCategoryMatch = (productCategories, categoryQuery) => {
  let counter = 0;

  for (let i = 0; i < categoryQuery.length; i++) {

    if (productCategories.includes(categoryQuery[i])) {
      counter++
    }
  }

  return counter >= 1;
};



const findProducts = ({ products, nameQuery = '', locationQuery = '', categoryQuery = [] }) => {
  const nameRegex = new RegExp(String.raw`${nameQuery.toLowerCase()}.*`);
  const locationRegex = new RegExp(String.raw`${locationQuery.toLowerCase()}.*`);


  const newProducts = products.filter(product => {
    let nameCheck = -1;
    if (nameQuery.length !== 0) {
      nameCheck = product.title.toLowerCase().match(nameRegex);
    }
    let locationCheck = -1;
    if (locationQuery.length !== 0) {
      locationCheck = product.address.place_name.toLowerCase().match(locationRegex);
    }
    let catCheck = -1;
    if (categoryQuery.length !== 0)
      catCheck = isCategoryMatch(product.category, categoryQuery);
    if (nameCheck === -1 && locationCheck === -1 && catCheck === -1)
      return products;
    return nameCheck && locationCheck && catCheck
  });
  return newProducts;


};


const useStyles = makeStyles((theme) => ({
  root: {
    marginTop: theme.spacing(1),
  },
}));
function ProductsFilter({ history, location }) {
  const classes = useStyles();
  const dispatch = useDispatch();


  const products = useSelector((state) => state.products.products);
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [places, setPlaces] = useState(null);

  useEffect(() => {

      setFilteredProducts(products);

  }, [products])
  // useEffect(() => {
  //     dispatch(fetchProducts());
  // }, [parsed.search.length == 0]);


  useEffect(() => {
    var temp_places = [];
    products.map((product) => {
      temp_places.push([product.address.longitude, product.address.latitude]);
    });
    // console.log("set Places", temp_places);
    setPlaces(temp_places);
  }, [products]);

  const handleFilter = (queryParams) => {
    // console.log('queryParams', queryParams)
    // console.log(products)

      const newProducts = findProducts({ products, ...queryParams });

      setFilteredProducts(newProducts);
  }

  useEffect(() => {
    dispatch(fetchProducts(location.search));


  }, [location.search]);

  return (
    
      <Grid container  md={16} xs={12} className={classes.root} style={{marginBottom:"2rem"}}>
        <Grid item xs={12} md={3} style={{ width: "100%" }} >
          <FilterLists handleFilterClick={handleFilter} />
        </Grid>
        <Grid item xs={12} md={5}  className="h-screen"  style={{ width: "100%", overflowY:"auto"}}>
          {filteredProducts &&
            filteredProducts.map((product, key) => {
              return <ProductCard key={key} product={product} />;
            })}
        </Grid>
        <Grid item xs={0} md={4} height="400px" style={{ width: "100%" }}/* className="rounded-md" */>
          <DisplayPlace places={places} products={products} />

        </Grid>
      </Grid>
  );
}

export default ProductsFilter;

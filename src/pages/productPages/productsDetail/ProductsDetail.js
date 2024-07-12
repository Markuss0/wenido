import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { Redirect } from "react-router-dom";
// import { Link } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import PersonIcon from "@material-ui/icons/Person";
import EmailIcon from "@material-ui/icons/Email";
import ProductItem from "../products/components/ProductItem";
import PhoneIcon from "@material-ui/icons/Phone";
import LocationIcon from "@material-ui/icons/LocationOn";

import emailjs from 'emailjs-com';

import mediumZoom from 'medium-zoom';

import Grid from "@material-ui/core/Grid";
import Button from "@material-ui/core/Button";
// import Paper from "@material-ui/core/Paper";
import IconButton from "@material-ui/core/IconButton";
import Chip from "@material-ui/core/Chip";
import Clipboard from "react-clipboard.js";
import CloseIcon from "@material-ui/icons/Close";
import FileCopyIcon from "@material-ui/icons/FileCopyOutlined";
import FavoriteIcon from "@material-ui/icons/Favorite";
import Icon from '@material-ui/core/Icon';
import FavoriteBorderIcon from "@material-ui/icons/FavoriteBorder";
import teal from "@material-ui/core/colors/teal";

import { fetchProduct, fetchProducts } from "../../../redux/actions/productActions";
import { SaveChat } from "../../../redux/actions/chatActions";
import { updateFavoriteProducts } from "../../../redux/actions/profileActions/FavoriteProductsActions";
import { addNotif } from "../../../redux/actions/notifActions";
// import LoadingButton from "../../../components/loading/LoadingButton";
import ProductImages from "./components/ProductImages";
// import SizeGuide from "./components/SizeGuide";
import DisplayPlace from "../../../components/MapBox/DisplayPlace";
// import { TranslatorProvider, useTranslate } from "react-translate";
/* let translations = {
  locale: "DE",
  Home: {
    "Send Message": "Nachricht senden",
  }
}; */

const useStyles = makeStyles(theme => ({
  mt1: {
    marginTop: theme.spacing(1)
  },
  button: {
    width: "98%",
    [theme.breakpoints.down("sm")]: {
      width: "93%"
    },
    margin: theme.spacing(1),

  },
  buttonGreen: {
    color: theme.palette.common.white,
    backgroundColor: teal[500],
    "&:hover": {
      backgroundColor: teal[600]
    }
  },
  description: {
    whiteSpace: "pre-line"
  },
  sizeButton: {
    marginLeft: theme.spacing(1)
  },
  mb2: {
    marginBottom: theme.spacing(2)
  },
  img: {
    border: "1px solid gray",
    padding: "5px",
    marginRight: "10px",
    objectFit: "contain"
  },
  fixed: {
    position: "fixed",
    zIndex: 10,
    display: "flex",
    bottom: 0,
    left: 0,
    padding: "12px",
    width: "100%"
  },
  UserData: {
    borderWidth: "initial",
    marginTop: "2rem",
    borderRadius: "1rem",
    borderColor: "#f6e05f",
    marginBottom: "auto"
  },
  paddingleft: {
    paddingLeft: "25px"
  },
  right: {
    float: "right"
  },
  Icon: {
    color: "#757575",
    fontSize: 20,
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
  image: {
    flex: 1,
    width: 350,
    height: 350,
    resizeMode: 'cover',
    fontStretch: 'false',
    overflow: 'hidden',
    position: 'relative!important',
    display: 'inline-block',

  },
}));

const ProductsDetail = ({ match, history }) => {
  const countrycode = useSelector(state => state.lang.countrycode);
  const products = useSelector((state) => state.products.products);

  useEffect(() => { }, [countrycode])

  const { slug } = match.params;
  const dispatch = useDispatch();
  const {
    product,
    product: { }
  } = useSelector(state => state.products);
  // console.log("This is detail page", product)
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const classes = useStyles();
  // Size guide dialog

  var me = useSelector(state => state.auth.user);



  useEffect(() => {
    dispatch(fetchProduct(slug));
  }, [dispatch, slug]);




  const handleAddToFavProducts = () => {
    if (isAuthenticated) {
      dispatch(updateFavoriteProducts(product.id));
      return;
    }
    history.push("/login");
  };
  const sendMessage = () => {
    if (me.id === product.user) return;
    var newMessage = { 'product_id': product.id, 'created_at': new Date().toLocaleString(), 'chat_detail': "Hello, I am very interesting your product and so i'd like to discuss with me about it.", 'sender_id': me.id, 'receiver_id': product.user, 'is_new': true, 'new_message': true };
    dispatch(SaveChat(newMessage));
    // return (<Redirect to='/chats' />)
    history.push("/chats")
  }

  const reportProduct = () => {
    // console.log(product.id);

    let text = ""
    if (countrycode === "EN")
      text = "Are you sure you want to report this item?";
    else if (countrycode === "DE")
      text = "Möchten Sie diesen Artikel wirklich melden?";

    if (window.confirm(text)) {
      var feedback = window.prompt("Please enter the reason why:", "Reason");

      let user = product.user;

      var today = new Date(),
        date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate() + ' ' + today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();

      var templateParams = {
        user_id: user,
        product_id: product.id,
        message: feedback,
        timestamp: date,
      };

      console.log(templateParams);

      emailjs.send("service_g9li6rq", "template_sey8q55", templateParams, "user_alwwV6ErfoMbCMQUZlDTT")
        .then((result) => {
          console.log(result.text);
        }, (error) => {
          console.log("ERRORCINA", error.text);
        });

      history.push("/products/filter");
    }
  }

  mediumZoom('.zoom', {
    margin: 50,
  });

  console.log("id", product.address)

  return (
    <div className={classes.mt1}>
      <Clipboard
        onSuccess={() =>
          dispatch(
            addNotif({
              message: "Product link copied",
              options: {
                anchorOrigin: {
                  vertical: "bottom",
                  horizontal: "center"
                }
              }
            })
          )
        }
        component={IconButton}
        data-clipboard-text={window.location.href}
      >
        <FileCopyIcon />
      </Clipboard>
      <IconButton onClick={handleAddToFavProducts} color="secondary">
        {product.is_favorite_product === false ? (
          <FavoriteBorderIcon />
        ) : (
            <FavoriteIcon />
          )}
      </IconButton>
      <IconButton onClick={() => history.goBack()} className={classes.right}>
        <CloseIcon />
      </IconButton>
      <Grid xs={15} container spacing={2}>

        <Grid item md={4} xs={12} className={classes.mb2}>
          <Typography variant="h4" gutterBottom>
            {
              product.title
            }
          </Typography>
          <Grid xs={15} alignItems="center" style = {{justifyContent: "center",
    alignItems: "center"}}>
            <div class="center" >
              <ProductImages product={product} />
            </div>
          </Grid>

        </Grid>
        <Grid item md={4} xs={12} className={classes.mb2} style={{ padding: "1rem", paddingTop: "0" ,marginTop: "0.5rem"}}>
          {
            product.category && product.category.map((item, key) => {
              return <Chip label={item} color="primary" style={{ marginRight: 8, marginBottom: 10 }} />
            })
          }
          {
            <div md={4} xs={12} style={{marginTop: "0.5rem", wordWrap:"break-word"}}>
              <Typography variant="h5" gutterBottom>
                {
                  product.description // is description even stored in the database?
                }
              </Typography>
            </div>

          }

          {/* {product.available === false ? (
            <Typography gutterBottom color="error" variant="h5" component="h2">
              {/*unavailable
            </Typography>
          ) : (
            <div className={classes.mb2}>
              {product.discount_price ? (
                <React.Fragment>
                  <Typography
                    gutterBottom
                    variant="h5"
                    color="error"
                    component="h2"
                  >
                    {product.discount_percent}%
                  </Typography>
                  <Typography gutterBottom variant="h4" component="h2">
                    <del>{product.price}</del> {product.discount_price}
                  </Typography>
                </React.Fragment>
              ) : (
                <Typography gutterBottom variant="h4" component="h2">
                  {product.price}
                </Typography>
              )}
            </div>
          )} */}
          {/* {sizes.length !== 0 && (
            <div className={classes.mb2}>
              <Typography display="inline" variant="h6">
                sizes:
              </Typography>
              <Button
                onClick={() => setOpen(true)}
                className={classes.right}
                variant="outlined"
              >
                Size Guide
              </Button>
              <SizeGuide open={open} setOpen={setOpen} sizes={sizes} />
              <div className={classes.mt1}>
                {sizes.map(size => (
                  <Button
                    className={classes.sizeButton}
                    key={size.id}
                    variant={orderSize === size.id ? "contained" : "outlined"}
                    size="small"
                    color="secondary"
                    onClick={() => setOrderSize(size.id)}
                    disabled={!size.available}
                  >
                    {size.size}
                  </Button>
                ))}
              </div>
            </div>
          )} */}
        </Grid>
        <Grid item md={2} xs={12} style={{ marginTop: "2rem", textAlign: "center" }} className={classes.mb2, classes.paddingleft, classes.UserData}>
          <div>
            <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: "bold", marginBottom: "0" }}>
              User Data
            </p>
          </div>
          <div className="flex items-center">
            <PersonIcon className={classes.Icon} />

            <p className="text-sm pl-2 mt-2 ml-2" >
              {product.manager_data === undefined ? console.log("") : product.manager_data.fullname}
            </p>
          </div>
          <div className="flex items-center">
            <EmailIcon className={classes.Icon} />
            <div style={{ overflowX: "hidden" }}>
              <p className="text-sm pl-2 mt-2 ml-2 pr-2">
                {product.manager_data === undefined ? console.log("") : product.manager_data.email}
              </p>
            </div>
          </div>

          <div className="flex items-center">
            <PhoneIcon className={classes.Icon} />
            <p className="text-sm pl-2 mt-2 ml-2">
              {product.manager_data === undefined ? console.log("") : product.manager_data.phone_number}
            </p>
          </div>

          <div className="flex items-center">
            <LocationIcon className={classes.Icon} />
            <p className="text-sm pl-2 mt-2 ml-2">
              {product.address === undefined ? console.log("sranje") : product.address.place_name}
            </p>
          </div>
          <Grid className="flex items-center" style={{ alignItems: "center" }}>
            <Button variant="contained" style={{ backgroundColor: "#f6e05e", fontSize: "0.62rem", fontWeight: "bold", alignItems: "center" }} className={classes.button} endIcon={<Icon>send</Icon>} onClick={sendMessage}>
              {countrycode === "EN" ? "Send Message" : "Nachricht senden"}
            </Button>
          </Grid>

          <Grid className="flex items-center" style={{ alignItems: "center" }} >
            <Button variant="contained" style={{ backgroundColor: "#efad4c", fontSize: "0.6rem", fontWeight: "bold", padding: "0.6rem", alignItems: "center" }} className={classes.button} endIcon={<Icon>visibility</Icon>} onClick={() => history.push(`/user/${product.manager_data.id}`)}>
              {countrycode === "EN" ? "Another products from this user" : "Andere Produkte von diesem Benutzer"}
            </Button>
          </Grid>
          <Grid className="flex items-center" style={{ alignItems: "center" }} >
            <Button variant="contained" style={{ backgroundColor: "#fa8071", fontSize: "0.6rem", fontWeight: "bold", padding: "0.6rem", alignItems: "center" }} className={classes.button} endIcon={<Icon>info</Icon>} onClick={reportProduct}>
              {countrycode === "EN" ? "Report product" : "Produkt melden"}
            </Button>
          </Grid>
          {/* <Grid className="flex items-center" style={{ alignItems: "center" }}>
            <Button variant="contained" type="input" style={{ backgroundColor: "#f52547",fontSize: "0.6rem", fontWeight: "bold", padding: "0.6rem", alignItems: "center" }} endIcon={<Icon>info</Icon>} onClick={reportProduct}>
              {countrycode === "EN" ? "Report product" : "Produkt melden"}
            </Button>
          </Grid> */}
        </Grid>
        {
          product.address &&
          <Grid container alignItems="center" style={{ height: '360px', width: '75%', margin: '2rem auto' }}>
            <DisplayPlace place={{ center: [product.address.longitude, product.address.latitude] }} />
          </Grid>
        }
        <Grid container alignItems="center" style={{ marginTop: "2rem" }}>
          <div className="p-3 text-white font-bold text-lg border-0 rounded-md m-auto outline-none" style={{ backgroundColor: "black" }}>
            <p style={{ textAlign: "center", marginBottom: "0" }}>
              {countrycode === "EN"
                ? "More items by this user:"
                : "Mehr Produkte von diese Kunde"}
            </p>
          </div>
          <div className={classes.grid} style={{ marginTop: "2rem" }}>
            {products.map((product, key) => {
              if (key > 7) return;
              return <ProductItem product={product} history={history} />;
            })}
          </div>
          {/* <button
            className="p-3 text-white font-bold text-lg border-0 translate-x-24 mb-10 rounded-md m-auto outline-none"
            style={{ backgroundColor: "#f6e05e" }}
            onClick={() => history.push("/products/filter")}
          >
            {countrycode === "EN"
              ? "Load more..."
              : "Mehr laden..."}
          </button> */}
          {/*<Pagination location={location}/>*/}
        </Grid>

      </Grid>
    </div>
  );
};

export default ProductsDetail;

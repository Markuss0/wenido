import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import CardMedia from "@material-ui/core/CardMedia";
import Typography from "@material-ui/core/Typography";
import FileCopyIcon from "@material-ui/icons/FileCopyOutlined";
import IconButton from "@material-ui/core/IconButton";
import FavoriteBorderIcon from "@material-ui/icons/FavoriteBorder";
import FavoriteIcon from "@material-ui/icons/Favorite";

import { useDispatch, useSelector } from "react-redux";
import Clipboard from "react-clipboard.js";
import { updateFavoriteProducts } from "../../../../redux/actions/profileActions/FavoriteProductsActions";
import { addNotif } from "../../../../redux/actions/notifActions";

const useStyles = makeStyles((theme) => ({
  root: {
    height: "100%",
  },
  card: {
    height: "100%",
    padding: "1.2rem",
    borderRadius: "0.625rem",
    textAlign: "center",
    border: "1px solid rgb(223, 224, 229)",
    display: "grid",
    gridTemplateRows: "2rem 1fr 2rem",
  },
  toolbox: {
    display: "flex",
    justifyContent: "flex-end",
    width: "100%",
  },
  image: {
    objectFit: "contain",
    borderRadius: "10px",
    maxHeight: "150px",
    maxWidth: "100%",
    height: "100%",
    width: "100%",
  },
}));

const ProductItem = ({ product, history }) => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const classes = useStyles();
  const dispatch = useDispatch();
  const [localFavorite, setLocalFavorite] = useState(product.isFavorite);

  const handleAddToFavProducts = (event) => {
    if (isAuthenticated) {
      event.stopPropagation();
      dispatch(updateFavoriteProducts(product.id));
      setLocalFavorite(!localFavorite);
      return;
    }
    history.push("/login");
  };

  return (
    <div className={classes.root}>
      <div
        className={classes.card}
        onClick={() => history.push(`/products/${product.slug}`)}
      >
        <div className={classes.toolbox}>
          <Clipboard
            onClick={(e) => e.stopPropagation()}
            onSuccess={() =>
              dispatch(
                addNotif({
                  message: "Product link copied",
                  options: {
                    anchorOrigin: {
                      vertical: "bottom",
                      horizontal: "center",
                    },
                  },
                })
              )
            }
            component={IconButton}
            data-clipboard-text={window.location.href}
          >
            <FileCopyIcon />
          </Clipboard>
          <IconButton onClick={handleAddToFavProducts} color="secondary">
            {localFavorite ? < FavoriteIcon/> : <  FavoriteBorderIcon/>}
          </IconButton>
        </div>
        <div className={classes.imageWrap}>
          <CardMedia
            component="img"
            className={classes.image}
            src={product.photo_main}
            title={product.title}
          />
        </div>
        <div>
          <Typography noWrap gutterBottom variant="subtitle1" component="h2">
            {product.title}
          </Typography>
          {product.available === false ? (
            <Typography gutterBottom color="error" variant="h5" component="h2">
              {/*unavailable*/}
            </Typography>
          ) : (
            <React.Fragment>
              {product.discount_price ? (
                <React.Fragment>
                  <Typography
                    gutterBottom
                    variant="h6"
                    color="error"
                    component="h2"
                  >
                    {product.discount_percent}%
                  </Typography>
                  <Typography gutterBottom variant="h6" component="h2">
                    <del>{product.price}</del> {product.discount_price}
                  </Typography>
                </React.Fragment>
              ) : (
                <Typography gutterBottom variant="h6" component="h2">
                  {product.price}
                </Typography>
              )}
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductItem;

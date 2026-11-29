import React, { useEffect, useState } from "react";
import ReactMapGL, { Marker, Popup } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import RoomIcon from "@material-ui/icons/Room";
import { fetchProducts } from "../../redux/actions/productActions";
import { useDispatch, useSelector } from "react-redux";
import useReactRouter from "use-react-router";
import "../../App.css";
import { Grid } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";

import IconButton from "@material-ui/core/IconButton";
import { makeStyles } from "@material-ui/core/styles";
import teal from "@material-ui/core/colors/teal";

const useStyles = makeStyles(theme => ({
  mt1: {
    marginTop: theme.spacing(1)
  },
  button: {
    width: "98%",
    [theme.breakpoints.down("sm")]: {
      width: "93%"
    }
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
  button: {
    margin: theme.spacing(1),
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

function DisplayPlace(props) {
  const classes = useStyles();

  const [mapViewport, setMapViewport] = useState({});
  const [popupProduct, setPopupProduct] = useState(null);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  const products = useSelector((state) => state.products.products);
  useEffect(() => {
    if (props.place) {
      setMapViewport({
        longitude: props.place.center[0],
        latitude: props.place.center[1],
        zoom: 8,
      });
    }
  }, [props.place]);
  useEffect(() => {
    if (props.places && props.places.length > 0) {
      setMapViewport({
        longitude: props.places[0][0],
        latitude: props.places[0][1],
        zoom: 1,
      });
    }
  }, [props.places]);
  const { history } = useReactRouter();
  const [showPopup, togglePopup] = React.useState(false);
  const popupProductShow = () => {
    if (popupProduct) {
      console.log("This is popup product", popupProduct);
      var show_list = [];
      for (var i = 0; i < products.length; i++) {
        if (
          products[i].address.latitude === popupProduct.address.latitude &&
          products[i].address.longitude === popupProduct.address.longitude
        )
          show_list.push(products[i]);
      }
      console.log("show_list", show_list);
      // return <img src={"http://localhost:8000/media/product_photos/2020/07/27/6.webp"} width="150" height="150"/>
      return (
        <Popup
          closeButton={false}
          key={`popup-${popupProduct.id}`}
          longitude={popupProduct.address.longitude}
          latitude={popupProduct.address.latitude}


        >
          {show_list.length > 1 &&
            <Grid>

              <IconButton onClick={() => setPopupProduct(0)} className={classes.right} style={{ height: "1px", width: "1px" }}>
                <CloseIcon />
              </IconButton>
            </Grid>
          }

          <div style={{ width: "250px", borderRadius: "20px" }}>
            {show_list.length > 1 &&
              show_list.map((product) => (
                <Grid container spacing={1}>

                  <Grid item xs={5} sm={5} md={5} lg={5}>
                    <img
                      src={product.photo_main}
                      width="120"
                      alt="main"
                      height="120"
                      onClick={() => {
                        history.push("/products/" + product.slug);
                      }}
                      style={{ paddingBottom: 2 }}
                    />
                  </Grid>
                  <Grid item xs={7} sm={7} md={7} lg={7}>
                    <p
                      onClick={() => {
                        history.push("/products/" + product.slug);
                      }}
                      style={{
                        fontSize: 16,
                        fontWeight: "bold",
                        color: "#f6e05e",
                        borderRadius: "20px",
                      }}
                    >
                      {product.title}
                    </p>
                    <p style={{ fontSize: 12 }}>{product.address.place_name}</p>
                  </Grid>
                </Grid>
              ))}
            {show_list.length === 1 &&
              show_list.map((product) => (
                <Grid container spacing={1}>
                  <Grid item xs={12} sm={12} md={12} lg={12}>
                    <IconButton onClick={() => setPopupProduct(0)} className={classes.right} style={{ height: "1px", width: "1px" }}>
                      <CloseIcon />
                    </IconButton>
                    <p
                      onClick={() => {
                        history.push("/products/" + product.slug);
                      }}
                      style={{
                        fontSize: 16,
                        fontWeight: "bold",
                        color: "#f6e05e",
                        borderRadius: "20px",
                      }}
                    >
                      {product.title}

                    </p>



                    <p style={{ fontSize: 12 }}>{product.address.place_name}</p>
                  </Grid>
                  <Grid item xs={12} sm={12} md={12} lg={12}>
                    <img
                      src={product.photo_main}
                      alt="main"
                      width="290"
                      height="170"
                      onClick={() => {
                        history.push("/products/" + product.slug);
                      }}
                      style={{ paddingBottom: 2 }}
                    />
                  </Grid>
                </Grid>
              ))}
          </div>
        </Popup>
      );
    }
  };
  if (!process.env.REACT_APP_MAPBOX_API_KEY) {
    return <p>Kartenansicht nicht eingerichtet. Bitte einen eigenen Mapbox-Token konfigurieren.</p>;
  }
  return (
    <ReactMapGL
      {...mapViewport}
      width="100%"
      height="100%"

      mapboxApiAccessToken={process.env.REACT_APP_MAPBOX_API_KEY || ''}
      mapStyle="mapbox://styles/mapbox/streets-v10"
      markerColor={"red"}
      onViewportChange={setMapViewport}
      onClick={() => {
        setPopupProduct(0);
      }}
    >
      {props.places &&
        props.places.length > 0 &&
        props.places.map((place, key) => {
          return (
            <Marker latitude={place[1]} longitude={place[0]} className="marker">
              {/*
                        <img src={"http://"+window.location.host+"/media/marker.png"} alt="marker" width="20" height="20" style={{marginTop:-20,marginLeft:-20, }}/> */}
              <RoomIcon
                style={{
                  stroke: "black",
                  color: "rgb(242,223,115)",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setPopupProduct(products[key]);
                }}
              />
            </Marker>
          );
        })}
      {popupProductShow()}
      {props.place && (
        <Marker
          latitude={props.place.center[1]}
          longitude={props.place.center[0]}
        >
          {/*<img src="https://img.icons8.com/color/48/000000/marker.png" width="40" height="40" style={{marginTop:-20,marginLeft:-20}}/>*/}
          <RoomIcon style={{ color: "#fdd835" }} />
        </Marker>
      )}
    </ReactMapGL>
  );
}

export default DisplayPlace;

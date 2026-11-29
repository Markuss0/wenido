import React from "react";
import { render } from "react-dom";
import { Provider } from "react-redux";
import "./style.css";
import './tailwind.output.css';

import store from "./redux/store";
import App from "./App";
import mapboxgl from 'mapbox-gl/dist/mapbox-gl'
mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_API_KEY || '';
render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById("root")
);

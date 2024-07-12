import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../../redux/actions/categoryActions";
import { Link as RouterLink } from "react-router-dom";
import Grid from "@material-ui/core/Grid";
import { Button } from "@material-ui/core";
import FilterCateItem from "./components/FilterCateItem";
import { fetchProducts } from "../../../redux/actions/productActions";
import { TranslatorProvider, useTranslate } from "react-translate";
import InputBase from "@material-ui/core/InputBase";
import useReactRouter from "use-react-router";
import queryString from "query-string";
let translations = {
  locale: "de",
  Home: {
    "Filter": "Filter",
    Category: "Kategorie",
    Location: "Standort",
    "less than": "weniger als",
  },
};

function FilterLists({ handleFilterClick }) {
  const categories = useSelector((state) => state.category.categories);
  const countrycode = useSelector((state) => state.lang.countrycode);

  const [nameQuery, setNameQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [categoryQuery, setCategoryQuery] = useState([]);
  const [activeCategories, setActiveCategories] = useState(new Set([]))



  useEffect(() => { 
  var input = document.getElementById("nameinput");
  var input1 = document.getElementById("locationinput");
  input.addEventListener("keyup", function(event) {
      if (event.keyCode === 13) {
          event.preventDefault();
          document.getElementById("filterit").click();
      }
  });

  /* if (input.length !== 0)
  {
    
  } */

  input1.addEventListener("keyup", function(event) {
    if (event.keyCode === 13) {
        event.preventDefault();
        document.getElementById("filterit").click();
    }
  })
}, [countrycode]);
  const dispatch = useDispatch();

  // name
  const [showTextTrueName, setShowTextTrueName] = useState(true);
  const [showTextFalseName, setShowTextFalseName] = useState(false);

  // location
  const [showTextTrueLoc, setShowTextTrueLoc] = useState(true);
  const [showTextFalseLoc, setShowTextFalseLoc] = useState(false);

  // category
  const [showTextTrue, setShowTextTrue] = useState(true);
  const [showTextFalse, setShowTextFalse] = useState(false);
  

  useEffect(() => {
    dispatch(fetchCategories);
  }, []);

  const handleAddChecked = (category) => {
      // if it exists, remove
      if (!activeCategories.has(category)) {
        activeCategories.add(category)
      } else {
        activeCategories.delete(category)
      }
      console.log(activeCategories);
  };


  const handleClick = () => {
    var locationinput = document.getElementById("locationinput");
    var nameinput = document.getElementById("nameinput");
    
    if (nameinput.value !== "")
    {
      setShowTextFalseName(showTextTrueName);
    }

    if (activeCategories.size !== 0)
    {
      setShowTextFalse(showTextTrue);
    }
    
    if (locationinput.value !== "")
    {
      setShowTextFalseLoc(showTextTrueLoc);
    }
    handleFilterClick({ nameQuery, locationQuery, categoryQuery: [...activeCategories] })
  }

  const clearName = () => {
    var name = ""
    handleFilterClick({ name, locationQuery, categoryQuery: [...activeCategories] })
    setShowTextFalseName(false);
    setNameQuery('')
  }

  const clearLocation = () => {
    var query = ""
    handleFilterClick({ nameQuery, query, categoryQuery: [...activeCategories] })
    setShowTextFalseLoc(false);
    setLocationQuery('')
  }

  const clearCategories = () => {
    activeCategories.clear();
    handleFilterClick({ nameQuery, locationQuery, categoryQuery: [...activeCategories] })
    setShowTextFalse(false);
    var check = document.querySelectorAll('input[type=checkbox]')
    check.forEach( el => {if(el.checked) el.click()});
    activeCategories.clear();
  }

  return (
    <Grid className="border rounded overflow-y-auto " >
      <p className="font-bold text-xl pl-2 py-2 border-b text-center">
        {countrycode == "EN" ? "Filter" : "Filter"}{" "}
      </p>
      <div className="h-screen " >
        <div className="px-2 pb-3 border-b">
        <div style={{display:"flex"}}>
          <p className="text-gray-800 py-2 text-sm pl-1 font-bold mb-0">Name: </p>
          {showTextFalseName &&  <button onClick={clearName} className="text-gray-800 pl-3 py-2 text-sm" >
                Clear
              </button>}
          </div>
          <div className="relative">
            <input id="nameinput" onChange={e => setNameQuery(e.target.value)} value={nameQuery} className="border rounded outline-none pl-10 text-sm py-1 w-full rounded-full bg-yellow-200 pr-3" />
            <div className="absolute top-0 left-0 items-center pl-2">
              <svg viewBox="0 0 24 24" className="w-5 h-5 mt-2 ml-1">
                <path
                  fill-rule="evenodd"
                  d="M20.2 18.1l-1.4 1.3-5.5-5.2 1.4-1.3 5.5 5.2zM7.5 12c-2.7 0-4.9-2.1-4.9-4.6s2.2-4.6 4.9-4.6 4.9 2.1 4.9 4.6S10.2 12 7.5 12zM7.5.8C3.7.8.7 3.7.7 7.3s3.1 6.5 6.8 6.5c3.8 0 6.8-2.9 6.8-6.5S11.3.8 7.5.8z"
                  clip-rule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <div className="px-2 pb-3 border-b">
          <div style={{display:"flex"}}>
            <p className="text-gray-800 pl-1 py-2 text-sm font-bold mb-0">
              {countrycode == "EN" ? "Location" : "Standort"} :{" "}
              </p>
              {showTextFalseLoc &&  <button onClick={clearLocation} className="text-gray-800 pl-3 py-2 text-sm" >
                Clear
              </button>}
              </div>
            <div className="relative">
              <input id="locationinput" onChange={e => setLocationQuery(e.target.value)} value={locationQuery} className="border rounded outline-none pl-10 text-sm py-1 w-full rounded-full bg-yellow-200 pr-3" />
              <div className="absolute top-0 left-0 items-center pl-2">
                <svg viewBox="0 0 24 24" className="w-5 h-5 mt-2 ml-1">
                  <path
                    fill-rule="evenodd"
                    d="M20.2 18.1l-1.4 1.3-5.5-5.2 1.4-1.3 5.5 5.2zM7.5 12c-2.7 0-4.9-2.1-4.9-4.6s2.2-4.6 4.9-4.6 4.9 2.1 4.9 4.6S10.2 12 7.5 12zM7.5.8C3.7.8.7 3.7.7 7.3s3.1 6.5 6.8 6.5c3.8 0 6.8-2.9 6.8-6.5S11.3.8 7.5.8z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div style={{display:"flex"}}>
            <p className="text-gray-800 pl-3 py-2 text-sm font-bold">
            {countrycode == "EN" ? "Category" : "Kategorie"} :{" "}
            </p>
                {showTextFalse &&  <button onClick={clearCategories} className="text-gray-800 pl-3 py-2 text-sm" >
              Clear
            </button>
            }
          </div>
          
          <div className="border-b pl-1">
            {categories.map((category, key) => {
              return <FilterCateItem handleAddChecked={handleAddChecked} category={category} />;
            })}
             
          </div>
        </div>
        <Grid className="text-center px-2 pb-3 border-b"style={{ marginBottom:"1rem" }} >
          <Button
            id="filterit"
            type="submit"
            className="border-0 outline-none"
            component={RouterLink}
            onClick={handleClick}
            to="/products/filter"
            style={{
              height: "2.5rem",
              borderRadius: 10,
              backgroundColor: "#f6e05e",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "1rem",
              marginBottom:"0.5rem"
            }}
          >
            <p style={{ color: "black", fontSize: "0.8rem", fontWeight: "bold"}}>Filter</p>
          </Button>
        </Grid>
      </div>
    </Grid>
  );
}

export default FilterLists;

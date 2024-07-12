import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../../../redux/actions/productActions";

import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import LoadingButton from "../../../components/loading/LoadingButton";
import CloudUploadIcon from '@material-ui/icons/CloudUpload';
import Checkbox from '@material-ui/core/Checkbox';
import ImageUploader from '../../profilePages/myProducts/ImageUploader';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CheckBoxOutlineBlankIcon from '@material-ui/icons/CheckBoxOutlineBlank';
import CheckBoxIcon from '@material-ui/icons/CheckBox';
import { fetchCategories } from "../../../redux/actions/categoryActions";
import { updateProduct, fetchMyProducts } from "../../../redux/actions/profileActions/MyProductActions";
import useReactRouter from "use-react-router";

import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import MaterialSelect from '@material-ui/core/Select';
import MenuItem from '@material-ui/core/MenuItem';
import { makeStyles } from "@material-ui/core/styles";
import axios from 'axios'

import { addNotif } from '../../../redux/actions/notifActions';

import Select from 'react-select'

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const useStyles = makeStyles(theme => ({
  root: {
      marginTop: theme.spacing(3)
  },
  wrapper: {
      padding: theme.spacing(2)
  },
  button: {
      padding: theme.spacing(1.3),
      background: '#fff9c4',
      outline: 'none',
      border: 0
  },
  iconButton: {
      margin: theme.spacing(1)
  }
}));

const ProductsDetailsEdit = () => {
  const classes = useStyles();
  const countrycode = useSelector(state => state.lang.countrycode);

  const dispatch = useDispatch();
  const product = useSelector(state => state.products.product);

  const { categories } = useSelector(state => state.category);
  const categoryOptions = categories.filter(category => category.id != 1)
  const [title, setTitle] = useState('');
  const [available, setAvailable] = useState(true);
  const [price, setPrice] = useState('');
  const [sale_count, setSaleCount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategories] = useState([]);
  const [photo_main, setPhoto_main] = useState('');
  const [photo_1, setPhoto_1] = useState('');
  const [photo_2, setPhoto_2] = useState('');
  const [photo_3, setPhoto_3] = useState('');
  const [photo_4, setPhoto_4] = useState('');
  const [photo_filename, setPhotoFileName] = useState(null);
  const [address, setAddress] = React.useState('');
  const [newCategories, setNewCategories] = useState([]);

  const [addresses, setAddresses] = useState([]);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);
  const [initImages, setInitImages] = useState([]);

  const { history } = useReactRouter();

  let { slug } = useParams();

  useEffect(() => {
    dispatch(fetchProduct(slug));
  }, [dispatch, slug]);

  useEffect(() => {
    axios.get("/api/addresses/").then(response => {
        const addresses = response.data
        setAddresses(addresses);
        setIsLoadingAddresses(false);
      });
}, []);

  useEffect(() => {
    if (!product) return;
    setTitle(product.title);
    setDescription(product.description);
    setAddress(product.address?.id);
    setCategories(product.category);
    handleInitImages(product);
  }, [product]);

  const handleInitImages = (product) => {
    let initialImages = [];
    if (product.photo_main) {
      setPhoto_main(product.photo_main);
      initialImages.push(product.photo_main);
    }
    if (product.photo_1) {
      setPhoto_1(product.photo_1);
      initialImages.push(product.photo_1)}; 
    if (product.photo_2) {
      setPhoto_2(product.photo_2);
      initialImages.push(product.photo_2)};
    if (product.photo_3) {
      setPhoto_3(product.photo_3);
      initialImages.push(product.photo_3)};
    if (product.photo_4) {
      setPhoto_4(product.photo_4);
      initialImages.push(product.photo_4)};

    setInitImages(initialImages);
  };

  const handleUploadImage = (event) => {

    if (event.length > 5) {
      alert("Please upload up to 5 images!")
      return null;
    }

    for (let i = 0; i < event.length; i++) {
      if (!photo_main)
      setPhoto_main(event[i])
      else if (!photo_1)
        setPhoto_1(event[i])
      else if (!photo_2)
        setPhoto_2(event[i])
      else if (!photo_3)
        setPhoto_3(event[i])
      else if (!photo_4)
        setPhoto_4(event[i])
      else {
        // alert("There are already 5 photos uploaded!")
        return null;
      }
    }
  };

  const handleChange = (e) => {
    const data = e.target.value;
    switch (e.target.name) {
      case 'product_location':
        setAddress(e.target.value);
        break;
      case 'title':
        setTitle(data);
        break;
      case 'price':
        setPrice(data);
        break;
      case 'description':
        setDescription(data);
        break;
      case 'sale_count':
        setSaleCount(data);
        break;
    }
  }
  useEffect(() => {
    dispatch(fetchCategories);
  }, [dispatch]);

  const handleInputCategories = (event, categories) => {
    let tempCategories = [];
    categories.map((category) => {
      tempCategories.push(category.id)
    });
    setCategories(tempCategories)
  };
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log({
      photo_main,
      photo_1,
      photo_2,
      photo_3,
      photo_4
    })

    if (title === '' || photo_main === '' || address === '' || description === '')
    {
      dispatch(addNotif({ message: "Please fill out all the fields", options: { variant: "error" }}));
      return;
    }

    let img_name_list = ""
    
    for (let i = 0; i < e.length; i++) {
      // setPhotoFileName(event.target.files[i].name);
      img_name_list += e[i].name + ', ';
      if (i == 0) setPhoto_main(e[i]);
      if (i == 1) setPhoto_1(e[i]);
      if (i == 2) setPhoto_2(e[i]);
      if (i == 3) setPhoto_3(e[i]);
      if (i == 4) setPhoto_4(e[i]);
      }

      setPhotoFileName(img_name_list);
    
    
    let formData = new FormData();
    formData.set('id', parseInt(product.id, 10));
    formData.set('title', title);
    formData.append('price', price);
    console.log("photomain", photo_main);
    formData.append('photo_main', photo_main);
    if (photo_1 != '') formData.append('photo_1', photo_1);
    if (photo_2 != '') formData.append('photo_2', photo_2);
    if (photo_3 != '') formData.append('photo_3', photo_3);
    if (photo_4 != '') formData.append('photo_4', photo_4);
    formData.append('description', description);
    formData.append('sale_count', sale_count);
    formData.append('available', available);
    formData.append('address', address);
  
    let ids = [];
    newCategories.map(category => {
      let categoryName = category.label;
      let id = categories.filter(cat => cat.title === categoryName)[0].id
      ids.push(id);
    });

    formData.append('category', ids);
    
    const productData = Object.fromEntries(formData)
    productData.category = ids;

    dispatch(updateProduct(JSON.stringify(productData)))
    dispatch(fetchMyProducts())
    history.push('/profile/products');
  }
  

  const formattedCategoryOptions = categoryOptions.map(option => ({ value: option.title, label: option.title }));
  
  useEffect(() => {
    if (!category) return;
    const initialCategory = category.map(category => ({ value: category, label: category }));
    setNewCategories(initialCategory);
    console.log(initialCategory);
  }, [category])

  if (!product && !isLoadingAddresses)
    return null;




    return (
      <form onSubmit={handleSubmit}>
          <Grid container spacing={3} className={classes.wrapper}>
              <Grid item md={6} xs={12}>
                  <TextField
                      name="title"
                      label={countrycode == "EN" ? "Product title" : "Produktname"}
                        fullWidth
                      value={title}
                      onChange={handleChange}
                      autoFocus
                  />
              </Grid>
              <Grid item md={6} xs={12}>
                  {/* <Autocomplete
                      multiple
                      id="category"
                      options={categoryOptions}
                      disableCloseOnSelect
                      getOptionLabel={(option) => option.title}
                      
                      renderOption={(option, { selected }) => (
                          <React.Fragment>
                              <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={category.includes(option.title) || selected}
                              />
                              {option.title}
                          </React.Fragment>
                      )}
                      renderInput={(params) => (
                          <TextField {...params} variant="outlined" label={countrycode == "EN" ? "Categories" : "Kategorien"} placeholder="Favorites" />
                      )}
                      onChange={handleInputCategories}
                  /> */}
                  <Select isMulti value={newCategories} defaultValue={newCategories} options={formattedCategoryOptions} 
                    
                  onChange={(values) => {
                    setNewCategories(values);
                    console.log('new balanc', newCategories);
                  }} />
              </Grid>

              <Grid item md={12} xs={12}>
                  <TextField
                      name="description"
                      label={countrycode == "EN" ? "Description" : "Beschreibung"}
                      fullWidth
                      rows={4}
                      value={description}
                      onChange={handleChange}
                      variant="outlined"
                      multiline
                  />
              </Grid>

              <Grid item md={12} xs={12}>
                  {/*<AddPlace setCoordinates = {setCoordinates} title={"Product location"}/>*/}
                  <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">{countrycode == "EN" ? "Address" : "Adresse"}</InputLabel>
                      <MaterialSelect
                          labelId="demo-simple-select-label"
                          name="product_location"
                          value={address}
                          onChange={handleChange}
                      >
                          {
                              addresses.map((address, key) => {
                                  return <MenuItem key={key} value={address.id}>{address.place_name}</MenuItem>
                              })

                          }
                      </MaterialSelect>
                  </FormControl>
              </Grid>
              <Grid item md={12} xs={12}>
                  <ImageUploader
                      withIcon={true}
                      withPreview={true}
                      accept="image/*"
                      defaultImages={initImages}
                      buttonText={countrycode == "EN" ? "Product photo" : "Produktfoto"}
                      imgExtension={[".jpg", ".gif", ".png", ".gif"]}
                      maxFileSize={5242880}
                      maxFileCount={5}
                      onChange={(event) => handleUploadImage(event)}
                  />
              </Grid>
              <Grid item md={12} xs={12}>
                  <LoadingButton
                      type="submit"
                      fullWidth
                      color="primary"
                      // disabled={!dirty || loading || !isValid}
                      className={classes.button}
                  >
                      {countrycode == "EN" ? "Change" : "Ändern"}
                  </LoadingButton>
              </Grid>

          </Grid>
      </form>
  );
}

export default ProductsDetailsEdit;
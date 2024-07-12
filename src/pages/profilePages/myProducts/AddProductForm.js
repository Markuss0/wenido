import React, { useEffect, useState } from 'react';
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import LoadingButton from "../../../components/loading/LoadingButton";
import { useDispatch, useSelector } from "react-redux";
import CloudUploadIcon from '@material-ui/icons/CloudUpload';
import Checkbox from '@material-ui/core/Checkbox';
import ImageUploader from './ImageUploader';
import Button from '@material-ui/core/Button';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CheckBoxOutlineBlankIcon from '@material-ui/icons/CheckBoxOutlineBlank';
import CheckBoxIcon from '@material-ui/icons/CheckBox';
import { fetchCategories } from "../../../redux/actions/categoryActions";
import { addNewProduct, fetchMyProducts } from "../../../redux/actions/profileActions/MyProductActions";
import useReactRouter from "use-react-router";
import AddPlace from "../../../components/MapBox/AddPlace";
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Select from '@material-ui/core/Select';
import MenuItem from '@material-ui/core/MenuItem';
import { fetchAddresses } from "../../../redux/actions/profileActions/AddressActions";
import axios from "axios";

import { TranslatorProvider, useTranslate } from "react-translate";
import { addNotif } from '../../../redux/actions/notifActions';


let translations = {
    locale: "DE",
    Home: {
        "All Products": "Alle Produkte",
        "Add new product": "Neues Produkt hinzufügen",
        "Product title": "Produktname",
        "Categories": "Kategorien",
        "Product photo": "Produktfoto",
        "Description": "Beschreibung",
        "Address": "Adresse",
        "Create": "Erstellen"
    }
};

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

function AddProductForm(props) {
    const countrycode = useSelector(state => state.lang.countrycode);

    useEffect(() => { }, [countrycode])
    
    const dispatch = useDispatch();
    const { categories } = useSelector(state => state.category);
    const categoryOpetions = categories.filter(category => category.id != 1)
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

    const [addresses, setAddresses] = useState([]);
    const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);

    const { history } = useReactRouter();

    useEffect(() => {
        axios.get("/api/addresses/").then(response => {
            const addresses = response.data
            console.log('init', addresses);
            checkForAddress(addresses);
            setAddresses(addresses);
            setIsLoadingAddresses(false);
          });
    }, []);

    function checkForAddress(addresses){
        if (addresses.length === 0) {
            dispatch(
                addNotif({
                  message: "Please add an address before adding a new item!",
                  options: { variant: "error" }
                })
              );

            history.push("/profile/addresses");
        }
    }

    const handleUploadImage = (event) => {

        let img_name_list = ""

        if (event.length > 5)
        {
            alert("Please upload up to 5 images!")
            return null;
        }

        for (let i = 0; i < event.length; i++)
        {
            if (photo_main !== null)
                setPhotoFileName(event[i])
            else if (photo_1 !== null)
                setPhoto_1(event[i])
            else if (photo_2 !== null)
                setPhoto_2(event[i])
            else if (photo_3 !== null)
                setPhoto_3(event[i])
            else if (photo_4 !== null)
                setPhoto_4(event[i])
            else
            {
                alert("There are already 5 photos uploaded!")
                return null;
            }
        }
        // console.log(event[0].name)
        for (let i = 0; i < event.length; i++) {
            // setPhotoFileName(event.target.files[i].name);
            img_name_list += event[i].name + ', ';
            if (i == 0) setPhoto_main(event[i]);
            if (i == 1) setPhoto_1(event[i]);
            if (i == 2) setPhoto_2(event[i]);
            if (i == 3) setPhoto_3(event[i]);
            if (i == 4) setPhoto_4(event[i]);
        }

        setPhotoFileName(img_name_list);
    };

    const { classes } = props
    const handleChange = (e) => {
        const data = e.target.value;
        switch (e.target.name) {
            case 'product_location':
                console.log(e);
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

        if (title === '' || photo_main === '' || address === '' || description === '')
        {
            dispatch(addNotif({ message: "Please fill out all the fields", options: { variant: "error" }}));
            return;
        }

        let formData = new FormData();
        formData.set('title', title);
        formData.append('price', price);
        formData.append('photo_main', photo_main);
        if (photo_1 != '') formData.append('photo_1', photo_1);
        if (photo_2 != '') formData.append('photo_2', photo_2);
        if (photo_3 != '') formData.append('photo_3', photo_3);
        if (photo_4 != '') formData.append('photo_4', photo_4);
        formData.append('description', description);
        formData.append('sale_count', sale_count);
        formData.append('available', available);
        formData.append('address', address);
        category.map(item => {
            formData.append('category', item);
        })
        dispatch(addNewProduct(formData))
        dispatch(fetchMyProducts())
        history.push('/profile/products');
    }

    if (isLoadingAddresses) {
        return null;
    }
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
                    <Autocomplete
                        multiple
                        id="category"
                        options={categoryOpetions}
                        disableCloseOnSelect
                        getOptionLabel={(option) => option.title}
                        renderOption={(option, { selected }) => (
                            <React.Fragment>
                                <Checkbox
                                    icon={icon}
                                    checkedIcon={checkedIcon}
                                    style={{ marginRight: 8 }}
                                    checked={selected}
                                />
                                {option.title}
                            </React.Fragment>
                        )}
                        renderInput={(params) => (
                            <TextField {...params} variant="outlined" label={countrycode == "EN" ? "Categories" : "Kategorien"} placeholder="Favorites" />
                        )}
                        onChange={handleInputCategories}
                    />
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
                        <Select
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
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item md={12} xs={12}>
                    <ImageUploader
                        withIcon={true}
                        withPreview={true}
                        accept="image/*"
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
                        className={classes.button}
                        to={"products" + title}

                    >
                        {countrycode == "EN" ? "Create" : "Erstellen"}
                    </LoadingButton>
                </Grid>

            </Grid>
        </form>
    );
}

export default AddProductForm;
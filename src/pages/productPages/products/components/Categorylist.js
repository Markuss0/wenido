import React, {useEffect} from 'react';
import { makeStyles } from '@material-ui/core/styles';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import Grid from '@material-ui/core/Grid';
import ChildFriendlyIcon from '@material-ui/icons/ChildFriendly';
import FreeBreakfastIcon from '@material-ui/icons/FreeBreakfast';
import RadioIcon from '@material-ui/icons/Radio';
import RoomServiceIcon from '@material-ui/icons/RoomService';
import SportsEsportsIcon from '@material-ui/icons/SportsEsports';
import SportsCricketIcon from '@material-ui/icons/SportsCricket';
import CameraAltIcon from '@material-ui/icons/CameraAlt';
import DriveEtaIcon from '@material-ui/icons/DriveEta';
import LocalMallIcon from '@material-ui/icons/LocalMall';
import ToysIcon from '@material-ui/icons/Toys';
import SportsHandballIcon from '@material-ui/icons/SportsHandball';
import HomeWorkIcon from '@material-ui/icons/HomeWork';
import useReactRouter from "use-react-router";
import {useSelector} from "react-redux";
const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
        // maxWidth: 360,
        backgroundColor: theme.palette.background.paper,
    },
}));



export default function CategoryList() {
    const countrycode = useSelector(state =>state.lang.countrycode);

    useEffect(()=>{},[countrycode])

    const classes = useStyles();
    const { history } = useReactRouter();
    const handleSubmit = event => {
        // event.preventDefault();
        history.push(`/products/filter?category=${event}`);
    };
    return (
        <div className={classes.root}>
            <List component="nav" aria-label="main mailbox folders">
                <Grid container align="center" spacing={1} alignItems="center">
                   <Grid item xs = {12} sm={12} md={6} lg={6}  >
                       <ListItem button onClick={() => handleSubmit('baby-child')}>
                           <ListItemIcon>
                               <ChildFriendlyIcon />
                           </ListItemIcon>
                           <ListItemText primary={countrycode === "EN"?"Baby / Child":"Baby / Kinder"} />
                       </ListItem>
                       <ListItem button onClick={() => handleSubmit('beauty-health-wellness')}>
                           <ListItemIcon>
                               <FreeBreakfastIcon />
                           </ListItemIcon>
                           <ListItemText primary={countrycode === "EN"?"Beauty / Health / Wellness":"Beauty / Gesundheit / Wellness"} />
                       </ListItem>
                       <ListItem button onClick={() => handleSubmit('books-films-music')}>
                           <ListItemIcon>
                               <RadioIcon />
                           </ListItemIcon>
                           <ListItemText primary={countrycode === "EN"?"Books / Films / Music":"Bücher / Filme /  Musik" } />
                       </ListItem>
                       <ListItem button onClick={() => handleSubmit('services')}>
                           <ListItemIcon>
                               <RoomServiceIcon />
                           </ListItemIcon>
                           <ListItemText primary={countrycode === "EN"?"Services":"Dienstleistungen"} />
                       </ListItem>
                       <ListItem button onClick={() => handleSubmit('leisure-hobby')}>
                           <ListItemIcon>
                               <SportsCricketIcon />
                           </ListItemIcon>
                           <ListItemText primary={countrycode === "EN"?"Leisure / Hobby":"Freizeit / Hobby"} />
                       </ListItem>
                       <ListItem button onClick={() => handleSubmit('games-consoles')}>
                           <ListItemIcon>
                               <SportsEsportsIcon />
                           </ListItemIcon>
                           <ListItemText primary={countrycode === "EN"?"Games / Consoles":"Games / Konsolen"} />
                       </ListItem>
                   </Grid>
                    <Grid item xs = {12} sm={12} md={6}>
                        <ListItem button onClick={() => handleSubmit('camera-tv-multimedia')}>
                            <ListItemIcon>
                                <CameraAltIcon />
                            </ListItemIcon>
                            <ListItemText primary={countrycode === "EN"?"Camera / TV / Multimedia" : "Kamera / TV /  Multimedia"} />
                        </ListItem>
                        <ListItem button onClick={() => handleSubmit('car-accessories-motorcycle-parts')}>
                            <ListItemIcon>
                                <DriveEtaIcon />
                            </ListItemIcon>
                            <ListItemText primary={countrycode === "EN"?"Car accessories / Motorcycle parts":"KFZ Zubehör / Motorradteile"} />
                        </ListItem>
                        <ListItem button onClick={() => handleSubmit('clothing-jewelry')}>
                            <ListItemIcon>
                                <LocalMallIcon />
                            </ListItemIcon>
                            <ListItemText primary={countrycode === "EN"?"Clothing / Jewelry":"Kleidung / Kleidung"} />
                        </ListItem>
                        <ListItem button onClick={() => handleSubmit('toy')}>
                            <ListItemIcon>
                                <ToysIcon />
                            </ListItemIcon>
                            <ListItemText primary={countrycode === "EN"?"Toy":"Spielzeug"} />
                        </ListItem>
                        <ListItem button onClick={() => handleSubmit('sports-sports-equipment')}>
                            <ListItemIcon>
                                <SportsHandballIcon />
                            </ListItemIcon>
                            <ListItemText primary={countrycode === "EN"?"Sports / Sports equipment":"Sport / Sportausrüstung"} />
                        </ListItem>
                        <ListItem button onClick={() => handleSubmit('workshop-house-garden')}>
                            <ListItemIcon>
                                <HomeWorkIcon />
                            </ListItemIcon>
                            <ListItemText primary={countrycode === "EN"?"Workshop / House / Garden":"Werkstatt / Haus /   Garten"} />
                        </ListItem>
                    </Grid>
                </Grid>

            </List>
        </div>
    );
}
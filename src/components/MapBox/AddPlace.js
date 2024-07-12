import React, {useEffect} from 'react';
import Typography from "@material-ui/core/Typography";
import AutocompletePlace from "./AutocompletePlace";
import DisplayPlace from "./DisplayPlace";
import {useSelector} from "react-redux";
import Grid from "@material-ui/core/Grid";
function AddPlace(props) {
    const countrycode = useSelector(state =>state.lang.countrycode);

    useEffect(()=>{},[countrycode])

    const [place, setPlace] = React.useState(null)
    const handleSelect = place => {
        setPlace( place )
        props.setCoordinates(place)
    }
    return (
        <div>
            <Typography>{props.title}</Typography>
            <AutocompletePlace onSelect={handleSelect} defaultValue={props.defaultPlaceName}/>
            {!place && <Typography variant="caption" style={{paddingLeft:10}}>{countrycode ==="US"?"No place selected": "Kein Standort ausgewählt"}</Typography>}
            {
                place && <div className="flex" height = "360px">
                     <Grid container alignItems="center" style={{height:'360px', width: '100%', margin: '2rem auto'}}>
                    <DisplayPlace place={place}/>

                     </Grid>
                </div>
            }
        </div>
    );
}

export default AddPlace;
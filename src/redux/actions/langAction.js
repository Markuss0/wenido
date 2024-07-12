import { SET_LANG } from "../types";

export const SetLang =(countrycode) => dispatch => {
    dispatch({type: SET_LANG, payload:countrycode, });
};

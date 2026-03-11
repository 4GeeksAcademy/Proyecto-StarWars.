import { useReducer } from "react";

export const storeReducer = (state, action) => {
    console.log("Acción recibida en Reducer:", action);
    switch (action.type) {

        case "GET_CHARACTERS":
            return {
                ...state,
                characters: action.payload
            };

        case "GET_PLANETS":
            return {
                ...state,
                planets: action.payload
            };


        case "GET_VEHICLES":
            return {
                ...state,
                vehicles: action.payload
            };
        case "ADD_FAVORITE":
            return {
                ...state,
                favorites: [...state.favorites, action.payload]
            };
        case "REMOVE_FAVORITE":
            return {
                ...state,
                favorites: state.favorites.filter(fav => fav._id !== action.payload)
            };
        default:
            return state;
    }
};

const useglobalReducer = (initialState) => {
    const [store, dispatch] = useReducer(storeReducer, initialState);
    return {store, dispatch};
};

export default useglobalReducer;


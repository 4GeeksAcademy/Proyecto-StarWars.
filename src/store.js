import { getStarWarsData } from "./pages/fetch";

export const getState = ({ getStore, getActions, dispatch }) => {


  return {
    store: {
      characters: [],
      planets: [],
      vehicles: [],
      favorites: []
    },

    // obterner personajes
    actions: {
      getCharacters: async () => {
        const data = await getStarWarsData("characters");
        console.log("enviando personajes", data?.data);
        
        if (data && data.data) {
          dispatch({ type: "GET_CHARACTERS", payload: data.data});
        }
      },

    // obtener planetas

    getPlanets: async () => {
      const data = await getStarWarsData("locations");
      if (data && data.data) {
      dispatch({ type: "GET_PLANETS", payload: data.data });
    }
  },
    
  // agregar vehicles
    getVehicles: async () => {
      const data = await getStarWarsData("vehicles");
      if (data && data.data) {
        dispatch({ type: "GET_VEHICLES", payload: data.data });
      }},

    

      // agregar a favoritos
      
      actualizarFavoritos: (item) => {
        const store = getStore();
        const isFavorite = store.favorites.some(fav => fav._id === item._id);
        if (isFavorite) {
          dispatch({ type: "REMOVE_FAVORITE", payload: item._id });
        } else {
          dispatch({ type: "ADD_FAVORITE", payload: item });
        }
      },
    }
  };
};




import React, {useContext} from "react";
import { Context } from "../routes";
import { Link } from "react-router-dom";


export const Card = ({item, type}) => {
    const {store, actions} = useContext(Context);
    const isFavorite = store.favorites.some(fav => fav._id === item._id);
    return (
        <div className="card m-2 shadow-sm" style={{minWidth:"18rem", maxWidth:"18rem", backgroundColor: "#282727", color: "white", border: "1px solid #444"}}>
            
            <img 
            src={item.image}
            className="card-img-top p-2"
            alt={item.name}
            style={{height:"250px", objectFit:"cover", borderRadius:"15px"}}
            onError={(e) => { e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg"; }}/>
            
            

            <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title text-light">{item.name}</h5>
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <Link to={`/detail/${type}/${item._id}`} className="btn btn-outline-info"> Leer más</Link>
                    <button
                    className={`btn ${isFavorite ? "btn-warning" : "btn-outline-warning"}`}
                    onClick={() => actions.actualizarFavoritos(item)}> 
                    <i className={isFavorite ? "fas fa-heart" : "far fa-heart"}> </i>
                    </button>
                    </div>
                    </div>
                    </div>
    

    );
};

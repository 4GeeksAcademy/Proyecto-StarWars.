import React,{useContext} from "react";
import { Link } from "react-router-dom";
import { Context } from "../routes";
	


export const Navbar = () => {
const {store, actions} = useContext(Context);

	return (
		<nav className="navbar navbar-dark bg-black mb-3 px-5 shadow-lg sticky-top">
			<div className="container-fluid">
				<Link to="/">
				<img 
				src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg"
				alt="Star wars logo"
				style={{width:"80px"}}
				/>
				</Link>
			
				<div className="desplegable">
					<button 
					className="btn btn-warning dropdown-togle d-flex aling-items-center"
					type="button"
					id="dropdownMenuButton1"
					data-bs-toggle="dropdown"
					aria-expanded="false"> Favoritos
					<span className="badge bg-secondary ms-2">
						{store.favorites.length}
					</span>
				</button>
				
				<ul className="dropdown-menu dropdown-menu-end bg-dark border-secondary" aria-labelledby="dropdownMenuButton1">
				{store.favorites.length > 0 ? (
				 store.favorites.map((fav) => (
					<li
					key={fav._id}
					className="dropdown-item d-flex justify-content-between align-items-center text-light py-2">
					<span style={{fontSize:"0.9rem", marginRight:"15px"}}>
					 {fav.name}
					</span>

					<i
					className="fas fa-trash-alt text-danger"
					style={{cursor:"pointer"}}
					onClick={(e)=>{
						e.stopPropagation();
						actions.actualizarFavoritos(fav);
					}}>  </i>
					</li>	
				 ))
				) : (
					<li className="dropdown-item text-center text-muted">No hay favoritos</li>
				)}
				</ul>
				</div>
			</div>
		</nav>
	);
};
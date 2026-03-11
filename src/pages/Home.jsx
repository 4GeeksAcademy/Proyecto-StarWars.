import React, {useContext, useEffect} from "react";
import { Context } from "../routes";
import { Card } from "../components/Card";
import "../index.css"; 

export const Home = () => {
const {store, actions} = useContext(Context);

// Cargar datos al montar el componente

useEffect(() => {
actions.getCharacters();
actions.getPlanets();
actions.getVehicles();
}, []);

console.log("¿Qué hay en el store?", store);

	return (
		<div className="container-fluid mt-5 px-5">
          <h2 className="mb-4">Personajes</h2>
          <div className="d-flex  flex-row overflow-auto pb-4 mb-5 scrol-container">
				{store.characters.length > 0 ? (
					store.characters.map((item) => (
						<Card 
						key={item._id} 
						item={item} 
						type="characters" />
					))
				) : (
					<div className="text-danger ms-3">
					<span>Cargando...</span>
					</div>
				)}	
			</div>

		  <h2 className="mb-4">Planetas</h2>
		  <div className="d-flex  flex-row overflow-auto pb-4 mb-5 scrol-container">
				{store.planets.length > 0 ? (
					store.planets.map((item) => (
						<Card 
						key={item._id} 
						item={item} 
						type="locations" />
					))
				) : (
					<div className="text-danger ms-3">
					<span>Cargando...</span>
					</div>
				)}	
			</div>

		  <h2 className="mb-4">Vehicles</h2>
		  <div className="d-flex  flex-row overflow-auto pb-4 mb-5 scrol-container">
				{store.vehicles.length > 0 ? (
					store.vehicles.map((item) => (
						<Card 
						key={item._id} 
						item={item} 
						type="vehicles" />
					))
				) : (
					<div className="text-danger ms-3">
					<span>Cargando...</span>
					</div>
				)}	
			</div>
		</div>
	);
}; 
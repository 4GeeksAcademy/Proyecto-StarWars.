import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStarWarsDataDetalles } from "./fetch"; 

export const Detalles = () => {
    const { type, id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [cargando, setCargando]= useState(true);

    useEffect(() => {
        const Procesando = async () => {
            setCargando(true);
            const data= await getStarWarsDataDetalles(type, id);
            if(data){
              setItem(data);
            }
            setCargando(false);
        };

        Procesando();
    }, [id, type]);

    if (cargando) return <h2 className="text-warning">Cargando detalles...</h2>;

    if (!item) return <h2 className="text-white">No se encuentra</h2>

    return (
        <div className="container mt-5 bg-dark text-white p-4 rounded shadow">
            <div className="row">
                <div className="col-md-6">
                    <img 
                    src={item.image} 
                    className="img-fluid rounded" 
                    alt={item.name} />
                </div>
                <div className="col-md-6">
                    <h1 className="text-warning">{item.name}</h1>
                    <p>{item.description}</p>
                    <button className="btn btn-outline-primary" 
                    onClick={() => navigate("/")}>
                    Inicio
                    </button>   
                </div>
            </div>
        </div>
    );
};
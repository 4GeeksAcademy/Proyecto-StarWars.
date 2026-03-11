import React, { useReducer } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom/dist";
import { getState } from "../store";
import { storeReducer } from "../hooks/useGlobalReducer";
import { Home } from "../pages/Home";
import { Navbar } from "../components/Navbar"
import { Footer } from "../components/Footer"
import { NavegationRoutes, Context } from "../routes";





const Layout = () => {  // todo esto es para que la pagina mientras espera la información de las llamadas no se colapse. 
    const initialState = getState({ getStore: () => ({}), getActions: () => ({}), dispatch: () => {} }).store;
    const [state, dispatch] = useReducer(storeReducer, initialState);
    const actions = getState({
        getStore: () => state,
        getActions: () => actions,
        dispatch: dispatch
    }).actions;

    const basename = import.meta.env.BASE_URL || "";

    return (
        <div className="d-flex flex-column h-100">
            <Context.Provider value={{ store: state, actions: actions }}>   
                <BrowserRouter basename={basename}>
                    <Navbar />
                    <NavegationRoutes />
                    <Footer />
                </BrowserRouter>
            </Context.Provider>
        </div>
    );
};

export default Layout
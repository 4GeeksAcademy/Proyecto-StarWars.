import React from "react";
import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { createContext } from "react";
import { Detalles } from "./pages/Single"


export const Context = createContext(null);

export const  NavegationRoutes = () => {

return(

  <Routes>
    <Route element ={<Home/>} path="/"/>
    <Route element= {<h1 className="text-center mt-5">404 - not found!</h1>} path="*"/> 
    <Route path="/detail/:type/:id" element={<Detalles/>} />
  </Routes>
    
)

};
    

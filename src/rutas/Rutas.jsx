import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";

import {Inicio} from '../paginas/Inicio.jsx';
import {Gemini} from '../paginas/Gemini.jsx';

export function Rutas() {

    return (
   
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio/>} />
        <Route path="/Gemini" element={<Gemini/>} />
      </Routes>
        </BrowserRouter>
      );

}



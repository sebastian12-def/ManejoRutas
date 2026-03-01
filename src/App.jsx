import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Dashboard from "./Pages/Dashboard";
import Servicios from "./Pages/Servicios";
import Portafolio from "./Pages/Portafolio";
import Soporte from "./Pages/Soporte";
import ProyectoDetalle from "./Pages/ProyectoDetalle";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/soporte" element={<Soporte />} />

        
        <Route path="/proyectos/:codigo" element={<ProyectoDetalle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;